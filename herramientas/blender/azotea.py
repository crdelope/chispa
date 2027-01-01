"""Construye la azotea flotante de Chispa y la exporta a public/modelos/azotea.glb."""

import math
from pathlib import Path

import bmesh
import bpy

# Medidas generales del escenario, en metros
RADIO_AZOTEA = 12.0
GROSOR_CUBIERTA = 1.2
ALTURA_TARIMA = 0.3
RADIO_TARIMA = 4.0

# Terrazas y rampas
ALTURA_TERRAZA = 3.0
GROSOR_TERRAZA = 0.4
TERRAZA_ANCHO = 4.0
TERRAZA_LARGO = 4.0
TERRAZA_CENTRO_X = 8.0
TERRAZA_CENTRO_Y = 5.5
RAMPA_LARGO = 6.0
RAMPA_ANCHO = 2.0
RAMPA_Y = 5.5
RAMPA_GROSOR = 0.2

# Torre con ascensor
ALTO_TORRE = 6.0
TORRE_ANCHO = 3.5
TORRE_CENTRO_Y = 9.0
GROSOR_TORRE = 0.4
ASCENSOR_ANCHO = 2.0
ASCENSOR_ALTO = 0.25
MARGEN_HUECO_ASCENSOR = 0.2

# Isla con puente
RADIO_ISLA = 3.0
ISLA_CENTRO_Y = -17.0
ISLA_GROSOR = 0.8
PUENTE_ANCHO = 2.0
PUENTE_LARGO = 4.0
PUENTE_CENTRO_Y = -12.5
PUENTE_GROSOR = 0.3

# Decoración y obstáculos
RADIO_PILAR = 0.35
ALTO_PILAR = 4.0
NUM_PILARES = 8
RADIO_PILARES = 8.5
TAMANO_CAJA = 1.2
ALTO_MURETE = 0.8
GROSOR_MURETE = 0.3
TAMANO_MUELLE = 1.5
ALTO_MUELLE = 0.25

# Texturas y exportación
UV_UNIDAD_METROS = 4.0
RAIZ = Path(__file__).resolve().parents[2]
SALIDA_GLB = RAIZ / "public" / "modelos" / "azotea.glb"

# Colores en hexadecimal (sRGB), convertidos a lineales al crear el material
COLOR_CUBIERTA = "#5c6470"
COLOR_TARIMA = "#7d8796"
COLOR_TERRAZA = "#8a6d53"
COLOR_RAMPA = "#a38260"
COLOR_TORRE = "#4c5561"
COLOR_ASCENSOR = "#d9a441"
COLOR_ISLA = "#66757a"
COLOR_PUENTE = "#9b7a58"
COLOR_PILAR = "#3e4652"
COLOR_CAJA = "#b4793f"
COLOR_MURETE = "#6f7782"
COLOR_MUELLE = "#3fa9a0"


def hex_a_rgb(color_hex: str) -> tuple[float, float, float]:
    """Convierte un color hexadecimal sRGB a RGB lineal para Blender."""
    valor = color_hex.lstrip("#")
    canales = [int(valor[i : i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(
        c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in canales
    )


def crear_material(nombre: str, color_hex: str):
    """Crea un material simple con el color ya pasado a lineal."""
    material = bpy.data.materials.new(nombre)
    bsdf = material.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*hex_a_rgb(color_hex), 1.0)
    bsdf.inputs["Roughness"].default_value = 0.75
    return material


def poligono_regular(radio: float, lados: int, cx: float = 0.0, cy: float = 0.0, inicio: float = 22.5):
    """Devuelve los vértices XY de un polígono regular centrado en (cx, cy)."""
    return [
        (
            cx + radio * math.cos(math.radians(inicio + 360.0 * i / lados)),
            cy + radio * math.sin(math.radians(inicio + 360.0 * i / lados)),
        )
        for i in range(lados)
    ]


def rectangulo(cx: float, cy: float, ancho: float, largo: float):
    """Devuelve los vértices XY de un rectángulo en sentido antihorario."""
    hx, hy = ancho / 2.0, largo / 2.0
    return [(cx - hx, cy - hy), (cx + hx, cy - hy), (cx + hx, cy + hy), (cx - hx, cy + hy)]


def crear_malla(nombre: str, vertices, caras, material, colision: bool = True):
    """Crea el objeto a partir de vértices y caras, con UV por proyección de cubo."""
    bm = bmesh.new()
    for vertice in vertices:
        bm.verts.new(vertice)
    bm.verts.ensure_lookup_table()
    for cara in caras:
        bm.faces.new([bm.verts[i] for i in cara])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.normal_update()

    capa_uv = bm.loops.layers.uv.verify()
    for cara in bm.faces:
        normal = cara.normal
        nx, ny, nz = abs(normal.x), abs(normal.y), abs(normal.z)
        for bucle in cara.loops:
            co = bucle.vert.co
            if nz >= nx and nz >= ny:
                u, v = co.x, co.y
            elif nx >= ny:
                u, v = co.y, co.z
            else:
                u, v = co.x, co.z
            bucle[capa_uv].uv = (u / UV_UNIDAD_METROS, v / UV_UNIDAD_METROS)

    malla = bpy.data.meshes.new(nombre)
    bm.to_mesh(malla)
    bm.free()
    malla.materials.append(material)

    objeto = bpy.data.objects.new(nombre, malla)
    COLECCION.objects.link(objeto)
    if colision:
        objeto["colision"] = 1
    return objeto


def crear_prisma(nombre: str, poligono, z_inf: float, z_sup, material, colision: bool = True):
    """Extruye un polígono XY entre z_inf y z_sup; z_sup puede ser una altura por vértice."""
    n = len(poligono)
    alturas = [float(z_sup)] * n if isinstance(z_sup, (int, float)) else [float(h) for h in z_sup]
    vertices = [(x, y, z_inf) for x, y in poligono] + [
        (x, y, altura) for (x, y), altura in zip(poligono, alturas)
    ]
    caras = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))]
    for i in range(n):
        j = (i + 1) % n
        caras.append((i, j, n + j, n + i))
    return crear_malla(nombre, vertices, caras, material, colision)


def crear_caja(nombre: str, cx: float, cy: float, ancho: float, largo: float, z_inf: float, z_sup: float, material):
    """Crea una caja rectangular con la propiedad de colisión."""
    return crear_prisma(nombre, rectangulo(cx, cy, ancho, largo), z_inf, z_sup, material)


def crear_punto(nombre: str, tipo: str, x: float, y: float, z: float):
    """Crea un objeto vacío con la propiedad tipo para el motor del juego."""
    vacio = bpy.data.objects.new(nombre, None)
    vacio.location = (x, y, z)
    vacio.empty_display_type = "PLAIN_AXES"
    vacio.empty_display_size = 0.5
    vacio["tipo"] = tipo
    COLECCION.objects.link(vacio)
    return vacio


def construir_escenario():
    """Construye todas las piezas sólidas y los puntos especiales de la azotea."""
    materiales = {
        "cubierta": crear_material("Cubierta", COLOR_CUBIERTA),
        "tarima": crear_material("Tarima", COLOR_TARIMA),
        "terraza": crear_material("Terraza", COLOR_TERRAZA),
        "rampa": crear_material("Rampa", COLOR_RAMPA),
        "torre": crear_material("Torre", COLOR_TORRE),
        "ascensor": crear_material("Ascensor", COLOR_ASCENSOR),
        "isla": crear_material("Isla", COLOR_ISLA),
        "puente": crear_material("Puente", COLOR_PUENTE),
        "pilar": crear_material("Pilar", COLOR_PILAR),
        "caja": crear_material("Caja", COLOR_CAJA),
        "murete": crear_material("Murete", COLOR_MURETE),
        "muelle": crear_material("Muelle", COLOR_MUELLE),
    }

    crear_prisma(
        "Cubierta_Octogonal",
        poligono_regular(RADIO_AZOTEA, 8),
        -GROSOR_CUBIERTA,
        0.0,
        materiales["cubierta"],
    )
    crear_prisma(
        "Tarima_Central",
        poligono_regular(RADIO_TARIMA, 8),
        0.0,
        ALTURA_TARIMA,
        materiales["tarima"],
    )

    for lado, signo in (("Este", 1.0), ("Oeste", -1.0)):
        centro_x = signo * TERRAZA_CENTRO_X
        crear_caja(
            f"Terraza_{lado}",
            centro_x,
            TERRAZA_CENTRO_Y,
            TERRAZA_ANCHO,
            TERRAZA_LARGO,
            ALTURA_TERRAZA - GROSOR_TERRAZA,
            ALTURA_TERRAZA,
            materiales["terraza"],
        )
        x_base = signo * (TERRAZA_CENTRO_X - TERRAZA_ANCHO / 2.0 - RAMPA_LARGO)
        x_cima = signo * (TERRAZA_CENTRO_X - TERRAZA_ANCHO / 2.0)
        if signo < 0.0:
            x_base, x_cima = x_cima, x_base
        poligono_rampa = [
            (x_base, RAMPA_Y - RAMPA_ANCHO / 2.0),
            (x_cima, RAMPA_Y - RAMPA_ANCHO / 2.0),
            (x_cima, RAMPA_Y + RAMPA_ANCHO / 2.0),
            (x_base, RAMPA_Y + RAMPA_ANCHO / 2.0),
        ]
        alturas = [0.02, ALTURA_TERRAZA, ALTURA_TERRAZA, 0.02] if signo > 0.0 else [
            ALTURA_TERRAZA, 0.02, 0.02, ALTURA_TERRAZA
        ]
        crear_prisma(
            f"Rampa_{lado}",
            poligono_rampa,
            -RAMPA_GROSOR,
            alturas,
            materiales["rampa"],
        )

    crear_caja(
        "Torre_Base",
        0.0,
        TORRE_CENTRO_Y,
        TORRE_ANCHO,
        TORRE_ANCHO,
        0.0,
        GROSOR_TORRE,
        materiales["torre"],
    )
    esquina = TORRE_ANCHO / 2.0 - GROSOR_TORRE / 2.0
    for i, (dx, dy) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1)), start=1):
        crear_caja(
            f"Torre_Pilar_{i}",
            dx * esquina,
            TORRE_CENTRO_Y + dy * esquina,
            GROSOR_TORRE,
            GROSOR_TORRE,
            GROSOR_TORRE,
            ALTO_TORRE - GROSOR_TORRE,
            materiales["torre"],
        )
    # Cubierta de la torre con un hueco para que pasen la plataforma y el robot.
    hueco_ascensor = ASCENSOR_ANCHO + MARGEN_HUECO_ASCENSOR
    borde_cubierta = (TORRE_ANCHO - hueco_ascensor) / 2.0
    centro_borde = hueco_ascensor / 2.0 + borde_cubierta / 2.0
    for nombre, cx, cy, ancho, largo in (
        ("Torre_Cubierta_Oeste", -centro_borde, TORRE_CENTRO_Y, borde_cubierta, TORRE_ANCHO),
        ("Torre_Cubierta_Este", centro_borde, TORRE_CENTRO_Y, borde_cubierta, TORRE_ANCHO),
        ("Torre_Cubierta_Sur", 0.0, TORRE_CENTRO_Y - centro_borde, hueco_ascensor, borde_cubierta),
        ("Torre_Cubierta_Norte", 0.0, TORRE_CENTRO_Y + centro_borde, hueco_ascensor, borde_cubierta),
    ):
        crear_caja(
            nombre,
            cx,
            cy,
            ancho,
            largo,
            ALTO_TORRE - GROSOR_TORRE,
            ALTO_TORRE,
            materiales["torre"],
        )
    plataforma = crear_caja(
        "Ascensor_Plataforma",
        0.0,
        TORRE_CENTRO_Y,
        ASCENSOR_ANCHO,
        ASCENSOR_ANCHO,
        GROSOR_TORRE,
        GROSOR_TORRE + ASCENSOR_ALTO,
        materiales["ascensor"],
    )
    plataforma["movil"] = "ascensor"

    crear_prisma(
        "Isla",
        poligono_regular(RADIO_ISLA, 6, 0.0, ISLA_CENTRO_Y, inicio=30.0),
        -ISLA_GROSOR,
        0.0,
        materiales["isla"],
    )
    crear_caja(
        "Puente",
        0.0,
        PUENTE_CENTRO_Y,
        PUENTE_ANCHO,
        PUENTE_LARGO,
        -PUENTE_GROSOR,
        0.0,
        materiales["puente"],
    )

    for i in range(NUM_PILARES):
        angulo = math.radians(22.5 + 360.0 * i / NUM_PILARES)
        crear_prisma(
            f"Pilar_{i + 1}",
            poligono_regular(
                RADIO_PILAR,
                8,
                RADIO_PILARES * math.cos(angulo),
                RADIO_PILARES * math.sin(angulo),
                inicio=0.0,
            ),
            -GROSOR_CUBIERTA - ALTO_PILAR,
            -GROSOR_CUBIERTA,
            materiales["pilar"],
        )

    posiciones_cajas = [
        (5.5, -3.5, 0.0),
        (-5.5, -3.5, 0.0),
        (2.5, -8.0, 0.0),
        (-2.5, -8.0, 0.0),
        (8.5, 6.5, ALTURA_TERRAZA),
    ]
    for i, (x, y, z) in enumerate(posiciones_cajas, start=1):
        crear_caja(
            f"Caja_{i}",
            x,
            y,
            TAMANO_CAJA,
            TAMANO_CAJA,
            z,
            z + TAMANO_CAJA,
            materiales["caja"],
        )

    posiciones_muretes = [
        (-2.75, -10.85, 2.5, GROSOR_MURETE),
        (2.75, -10.85, 2.5, GROSOR_MURETE),
        (10.9, -1.5, GROSOR_MURETE, 3.0),
        (-10.9, -1.5, GROSOR_MURETE, 3.0),
    ]
    for i, (x, y, ancho, largo) in enumerate(posiciones_muretes, start=1):
        crear_caja(
            f"Murete_{i}",
            x,
            y,
            ancho,
            largo,
            0.0,
            ALTO_MURETE,
            materiales["murete"],
        )

    posiciones_muelles = [(3.5, 8.0), (-3.5, 8.0), (0.0, -8.5)]
    for i, (x, y) in enumerate(posiciones_muelles, start=1):
        crear_caja(
            f"Muelle_{i}",
            x,
            y,
            TAMANO_MUELLE,
            TAMANO_MUELLE,
            0.0,
            ALTO_MUELLE,
            materiales["muelle"],
        )
        crear_punto(f"Pto_Muelle_{i}", "muelle", x, y, ALTO_MUELLE + 0.5)

    posiciones_aparicion = [
        (9.0, 0.0),
        (8.5, -3.0),
        (6.5, -6.0),
        (0.0, -6.5),
        (-6.5, -6.0),
        (-9.0, 0.0),
        (-5.0, 8.5),
        (5.0, 8.5),
    ]
    for i, (x, y) in enumerate(posiciones_aparicion, start=1):
        crear_punto(f"Aparicion_{i}", "aparicion", x, y, 0.1)

    crear_punto("Pto_Chispa", "chispa", 0.0, 0.0, ALTURA_TARIMA + 1.0)

    posiciones_turbo = [
        (0.0, -4.5, 0.8),
        (8.0, 5.5, ALTURA_TERRAZA + 0.8),
        (-8.0, 5.5, ALTURA_TERRAZA + 0.8),
        (0.0, ISLA_CENTRO_Y, 0.8),
    ]
    for i, (x, y, z) in enumerate(posiciones_turbo, start=1):
        crear_punto(f"Pto_Turbo_{i}", "turbo", x, y, z)

    crear_punto("Pto_Ascensor_Base", "ascensor", 0.0, TORRE_CENTRO_Y, GROSOR_TORRE + ASCENSOR_ALTO + 0.5)
    # Marca de arriba a ras del suelo de la cubierta (y = 6,0 m en el GLB).
    crear_punto("Pto_Ascensor_Cima", "ascensor", 0.0, TORRE_CENTRO_Y, ALTO_TORRE)


bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete()
COLECCION = bpy.data.collections.new("Azotea")
bpy.context.scene.collection.children.link(COLECCION)

construir_escenario()

SALIDA_GLB.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(
    filepath=str(SALIDA_GLB),
    export_format="GLB",
    export_extras=True,
    export_yup=True,
)
print(f"Azotea exportada a {SALIDA_GLB}")
