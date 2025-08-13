export const mockOrganizationalData = {
  mission:
    "Existimos porque una familia creció y quiso afrontar nuevos retos. Ahora somos transformadores de espacios, amamos la vida y creamos soluciones que ayudan a todos a mejorar su mundo para sentirse como en casa.",
  vision:
    "En la próxima década seguiremos transformando vidas desde lo cotidiano, siendo diez veces más grandes, acercando el diseño a la casa de muchas familias y promoviendo prácticas sostenibles que nos permitan ser una marca inspiradora para todas las generaciones.",
  // Mega ahora es global, pero los objetivos de gerencia serán por año
  mega: "Ser la empresa líder en innovación y sostenibilidad en el sector tecnológico para 2030, transformando la experiencia del usuario con soluciones disruptivas y éticas.",
  yearlyData: {
    2024: {
      managementObjectives: [
        "Aumentar la rentabilidad neta en un 10% mediante la optimización de costos y la eficiencia operativa.",
        "Mejorar la satisfacción del cliente en un 5% a través de un servicio post-venta excepcional y la personalización de productos.",
        "Fortalecer la cultura de innovación interna, lanzando al menos 2 proyectos piloto de nuevas tecnologías.",
      ],
      budgets: {
        annual: 1200000000,
        monthly: {
          "01": 100000000,
          "02": 100000000,
          "03": 100000000,
          "04": 100000000,
          "05": 100000000,
          "06": 100000000,
          "07": 100000000,
          "08": 100000000,
          "09": 100000000,
          10: 100000000,
          11: 100000000,
          12: 100000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Optimizar el proceso de producción para reducir el tiempo de ciclo.",
              krs: [
                "Reducir el tiempo de ciclo promedio en un 15% para el Q4.",
                "Disminuir el desperdicio de materiales en un 5%.",
              ],
            },
            {
              objective: "Mejorar la calidad del producto final.",
              krs: [
                "Reducir las devoluciones por defectos en un 10%.",
                "Aumentar el índice de satisfacción de calidad del cliente al 92%.",
              ],
            },
            {
              objective: "Implementar metodologías ágiles en el desarrollo de nuevos productos.",
              krs: [
                "Capacitar al 100% del equipo de desarrollo en Scrum para Q2.",
                "Reducir el tiempo de lanzamiento de prototipos en un 20%.",
              ],
            },
            {
              objective: "Mejorar la eficiencia energética de la planta.",
              krs: [
                "Reducir el consumo eléctrico en un 15%.",
                "Instalar paneles solares para cubrir el 30% de la demanda.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 1200000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 800000000, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 1100, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 1443, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 2543, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Mejorar la eficiencia de la distribución y entrega.",
              krs: [
                "Reducir los costos de transporte en un 10% para el Q3.",
                "Aumentar la puntualidad de entrega al 98%.",
              ],
            },
            {
              objective: "Optimizar la gestión de inventario.",
              krs: ["Reducir el stock de seguridad en un 15%.", "Mejorar la rotación de inventario en un 10%."],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 150000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 95, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 4.5, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Expandir el alcance de la marca y la visibilidad online.",
              krs: [
                "Aumentar el tráfico web orgánico en un 25% para el Q3.",
                "Incrementar la interacción en redes sociales (likes, shares, comments) en un 30%.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 50000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 1500, unit: "leads" },
          ],
        },
      ],
    },
    2025: {
      managementObjectives: [
        "Incrementar la cuota de mercado en un 3% con el lanzamiento de nuevos productos.",
        "Fomentar una cultura de innovación continua, con un 80% de participación en programas de ideación.",
        "Optimizar la experiencia del cliente en todos los puntos de contacto, logrando un NPS de 70.",
      ],
      budgets: {
        annual: 1300000000,
        monthly: {
          "01": 110000000,
          "02": 105000000,
          "03": 115000000,
          "04": 100000000,
          "05": 110000000,
          "06": 105000000,
          "07": 115000000,
          "08": 100000000,
          "09": 110000000,
          10: 105000000,
          11: 115000000,
          12: 100000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Aumentar la capacidad de producción para soportar nuevos lanzamientos.",
              krs: [
                "Incrementar la producción en un 20% para el Q2.",
                "Reducir el tiempo de inactividad de maquinaria en un 10%.",
              ],
            },
            {
              objective: "Integrar nuevas tecnologías en la línea de producción.",
              krs: [
                "Implementar un sistema de automatización en el 30% de las líneas.",
                "Capacitar al 100% del personal en nuevas herramientas.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 1150000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 1100000000, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 1513, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 1984, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 3496, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Optimizar la red de distribución para la expansión regional.",
              krs: [
                "Establecer 2 nuevos centros de distribución en la región.",
                "Reducir el tiempo de tránsito promedio en un 15% para envíos internacionales.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 140000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 96, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 4.8, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Lanzar campañas exitosas para los nuevos productos.",
              krs: [
                "Alcanzar 1 millón de impresiones en la campaña del Producto A.",
                "Generar 5000 leads calificados para el Producto B.",
              ],
            },
            {
              objective: "Fortalecer la presencia digital de la marca.",
              krs: [
                "Aumentar los seguidores en redes sociales en un 50%.",
                "Incrementar el tráfico orgánico al sitio web en un 30%.",
              ],
            },
            {
              objective: "Lanzar una nueva línea de productos con éxito.",
              krs: [
                "Alcanzar 10,000 unidades vendidas del nuevo producto en Q3.",
                "Lograr una tasa de conversión del 5% en la campaña de lanzamiento.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 60000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 2000, unit: "leads" },
          ],
        },
      ],
    },
    2026: {
      managementObjectives: [
        "Consolidar la expansión regional, logrando un 5% de cuota de mercado en los nuevos territorios.",
        "Diversificar la oferta de servicios, introduciendo 3 nuevas líneas de negocio.",
        "Optimizar la eficiencia operativa en un 7% a nivel global.",
      ],
      budgets: {
        annual: 1400000000,
        monthly: {
          "01": 120000000,
          "02": 110000000,
          "03": 125000000,
          "04": 110000000,
          "05": 120000000,
          "06": 110000000,
          "07": 125000000,
          "08": 110000000,
          "09": 120000000,
          10: 110000000,
          11: 125000000,
          12: 110000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Adaptar la producción a las demandas de los nuevos mercados.",
              krs: [
                "Ajustar el 20% de las líneas de producción para nuevos productos.",
                "Reducir los defectos específicos de nuevos productos en un 15%.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 1650000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 1100000000, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 1788, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 2344, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 4132, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Optimizar la logística para la diversificación de servicios.",
              krs: [
                "Establecer acuerdos con 2 nuevos proveedores logísticos.",
                "Reducir los tiempos de entrega para servicios especializados en un 20%.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 130000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 97, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 5.0, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Posicionar la marca en los nuevos mercados.",
              krs: [
                "Aumentar el reconocimiento de marca en un 10% en la nueva región.",
                "Generar 10,000 interacciones en campañas de lanzamiento regional.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 70000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 2500, unit: "leads" },
          ],
        },
      ],
    },
    2027: {
      managementObjectives: [
        "Liderar la innovación en el sector, lanzando una plataforma tecnológica disruptiva.",
        "Establecer 3 alianzas estratégicas con líderes de la industria.",
        "Aumentar la inversión en I+D en un 15%.",
      ],
      budgets: {
        annual: 1500000000,
        monthly: {
          "01": 125000000,
          "02": 125000000,
          "03": 125000000,
          "04": 125000000,
          "05": 125000000,
          "06": 125000000,
          "07": 125000000,
          "08": 125000000,
          "09": 125000000,
          10: 125000000,
          11: 125000000,
          12: 125000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Preparar la producción para la nueva plataforma tecnológica.",
              krs: [
                "Integrar nuevos componentes en el 50% de las líneas de ensamblaje.",
                "Reducir el tiempo de prototipado en un 20%.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 2450000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 1633333333, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 2246, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 2945, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 5191, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Optimizar la logística para el lanzamiento de la plataforma.",
              krs: [
                "Asegurar la disponibilidad de componentes críticos al 99%.",
                "Reducir los costos de almacenamiento en un 5%.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 120000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 98, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 5.2, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Generar expectación y adopción de la nueva plataforma.",
              krs: [
                "Alcanzar 50,000 registros en la plataforma en los primeros 3 meses.",
                "Lograr 100 menciones en medios especializados.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 80000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 3000, unit: "leads" },
          ],
        },
      ],
    },
    2028: {
      managementObjectives: [
        "Consolidar el liderazgo tecnológico, expandiendo la plataforma a nuevos segmentos de mercado.",
        "Aumentar la base de usuarios activos de la plataforma en un 20%.",
        "Mejorar la experiencia de usuario de la plataforma, logrando un CSAT de 90%.",
      ],
      budgets: {
        annual: 1600000000,
        monthly: {
          "01": 130000000,
          "02": 135000000,
          "03": 130000000,
          "04": 135000000,
          "05": 130000000,
          "06": 135000000,
          "07": 130000000,
          "08": 135000000,
          "09": 130000000,
          10: 135000000,
          11: 130000000,
          12: 135000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Adaptar la producción a las necesidades de nuevos segmentos.",
              krs: [
                "Desarrollar 3 nuevas variantes de producto para la plataforma.",
                "Reducir el tiempo de adaptación de línea en un 10%.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 3100000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 2066666667, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 2842, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 3727, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 6568, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Optimizar la logística para la expansión global de la plataforma.",
              krs: [
                "Establecer 1 nuevo hub logístico internacional.",
                "Reducir los tiempos de entrega internacionales en un 10%.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 110000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 98.5, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 5.5, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Impulsar la adopción de la plataforma en nuevos segmentos.",
              krs: [
                "Lanzar 2 campañas de marketing dirigidas a nuevos segmentos.",
                "Aumentar la tasa de conversión de la plataforma en un 2%.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 90000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 3500, unit: "leads" },
          ],
        },
      ],
    },
    2029: {
      managementObjectives: [
        "Ser reconocidos como líderes en sostenibilidad y responsabilidad social corporativa en el sector.",
        "Implementar un programa de sostenibilidad integral, reduciendo la huella de carbono en un 10%.",
        "Obtener 2 certificaciones de sostenibilidad reconocidas internacionalmente.",
      ],
      budgets: {
        annual: 1700000000,
        monthly: {
          "01": 140000000,
          "02": 140000000,
          "03": 140000000,
          "04": 140000000,
          "05": 140000000,
          "06": 140000000,
          "07": 140000000,
          "08": 140000000,
          "09": 140000000,
          10: 140000000,
          11: 140000000,
          12: 140000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Integrar prácticas de producción sostenible.",
              krs: [
                "Reducir el consumo de energía en un 10% en la planta.",
                "Utilizar materiales reciclados en el 20% de los productos.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 3950000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 2633333333, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 3621, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 4749, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 8369, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Optimizar la logística para reducir el impacto ambiental.",
              krs: [
                "Implementar rutas de entrega más eficientes, reduciendo emisiones en un 5%.",
                "Aumentar el uso de embalajes sostenibles al 50%.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 100000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 99, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 5.8, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Comunicar el compromiso de sostenibilidad de la marca.",
              krs: [
                "Lanzar una campaña de marketing de sostenibilidad con 1 millón de alcance.",
                "Aumentar el engagement en contenido de RSC en un 40%.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 100000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 4000, unit: "leads" },
          ],
        },
      ],
    },
    2030: {
      managementObjectives: [
        "Mantener el liderazgo en innovación, con un 30% de ingresos provenientes de nuevos productos/servicios.",
        "Alcanzar un índice de sostenibilidad del 95% en todas las operaciones.",
        "Expandir la presencia global a 2 nuevos continentes.",
      ],
      budgets: {
        annual: 1800000000,
        monthly: {
          "01": 150000000,
          "02": 150000000,
          "03": 150000000,
          "04": 150000000,
          "05": 150000000,
          "06": 150000000,
          "07": 150000000,
          "08": 150000000,
          "09": 150000000,
          10: 150000000,
          11: 150000000,
          12: 150000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Innovar en procesos de producción para nuevos productos.",
              krs: [
                "Desarrollar un prototipo de producción para el 100% de los nuevos productos.",
                "Reducir el tiempo de lanzamiento de nuevos productos en un 15%.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 4950000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 3300000000, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 4538, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 5951, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 10488, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Establecer una cadena de suministro global sostenible.",
              krs: [
                "Certificar al 80% de los proveedores clave en prácticas sostenibles.",
                "Reducir la huella de carbono de la logística en un 10%.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 90000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 99.5, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 6.0, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Posicionar la marca como líder global en sostenibilidad.",
              krs: [
                "Aumentar el reconocimiento de marca global en un 15%.",
                "Lograr 200 menciones en medios internacionales sobre sostenibilidad.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 110000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 4500, unit: "leads" },
          ],
        },
      ],
    },
    2031: {
      managementObjectives: [
        "Consolidar el liderazgo global, innovando en IA y expandiendo nuestra influencia a nuevos mercados emergentes.",
        "Integrar IA en el 50% de nuestros productos principales.",
        "Expandir a 3 nuevos mercados emergentes, logrando un 2% de cuota en cada uno.",
      ],
      budgets: {
        annual: 1900000000,
        monthly: {
          "01": 155000000,
          "02": 160000000,
          "03": 155000000,
          "04": 160000000,
          "05": 155000000,
          "06": 160000000,
          "07": 155000000,
          "08": 160000000,
          "09": 155000000,
          10: 160000000,
          11: 155000000,
          12: 160000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Implementar IA en la optimización de la producción.",
              krs: [
                "Reducir errores de producción en un 10% con IA.",
                "Optimizar el uso de recursos en un 5% con algoritmos de IA.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 5200000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 3500000000, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 4800, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 6200, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 11000, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Utilizar IA para la optimización de rutas logísticas.",
              krs: [
                "Reducir los tiempos de entrega en un 5% con IA.",
                "Optimizar la carga de vehículos en un 10% con IA.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 85000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 99.6, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 6.2, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Personalizar campañas de marketing con IA.",
              krs: [
                "Aumentar la tasa de conversión de campañas en un 3% con IA.",
                "Reducir el costo por adquisición de cliente en un 5% con IA.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 120000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 5000, unit: "leads" },
          ],
        },
      ],
    },
    2032: {
      managementObjectives: [
        "Consolidar la posición como líder en IA aplicada, expandiendo la cartera de productos y servicios basados en IA.",
        "Aumentar la inversión en investigación de IA en un 20%.",
        "Lograr un 90% de retención de clientes en productos con IA.",
      ],
      budgets: {
        annual: 2000000000,
        monthly: {
          "01": 165000000,
          "02": 165000000,
          "03": 170000000,
          "04": 165000000,
          "05": 165000000,
          "06": 170000000,
          "07": 165000000,
          "08": 165000000,
          "09": 170000000,
          10: 165000000,
          11: 165000000,
          12: 170000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Desarrollar capacidades de producción para productos de IA.",
              krs: [
                "Establecer una nueva línea de producción para componentes de IA.",
                "Reducir el tiempo de ensamblaje de productos de IA en un 10%.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 5500000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 3700000000, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 5000, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 6500, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 11500, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Optimizar la logística para productos de alta tecnología.",
              krs: [
                "Implementar un sistema de seguimiento en tiempo real para el 100% de los envíos.",
                "Reducir los daños en tránsito en un 5%.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 80000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 99.7, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 6.5, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Educar al mercado sobre los beneficios de la IA.",
              krs: [
                "Lanzar 3 webinars sobre IA con 1000 asistentes cada uno.",
                "Aumentar el conocimiento de la marca en IA en un 10%.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 130000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 5500, unit: "leads" },
          ],
        },
      ],
    },
    2033: {
      managementObjectives: [
        "Ser el ecosistema de soluciones tecnológicas más completo y confiable, con una presencia global consolidada.",
        "Expandir el ecosistema de soluciones, integrando 5 nuevas funcionalidades clave.",
        "Alcanzar una presencia en 50 países, con operaciones locales eficientes.",
      ],
      budgets: {
        annual: 2100000000,
        monthly: {
          "01": 175000000,
          "02": 175000000,
          "03": 175000000,
          "04": 175000000,
          "05": 175000000,
          "06": 175000000,
          "07": 175000000,
          "08": 175000000,
          "09": 175000000,
          10: 175000000,
          11: 175000000,
          12: 175000000,
        },
      },
      areas: [
        {
          name: "Produccion",
          description: "Gestión de la manufactura y ensamblaje de productos.",
          okrs: [
            {
              objective: "Optimizar la producción para la expansión global.",
              krs: [
                "Establecer 2 nuevas plantas de producción en regiones estratégicas.",
                "Reducir los costos de producción por unidad en un 5%.",
              ],
            },
          ],
          indicators: [
            { name: "VENTAS TAPICERIA", value: 5800000000, unit: "COP" },
            { name: "VENTAS MADERA", value: 3900000000, unit: "COP" },
            { name: "UNIDADES TAPICERIA", value: 5200, unit: "unidades" },
            { name: "UNIDADES MADERA", value: 6800, unit: "unidades" },
            { name: "TOTAL UNIDADES", value: 12000, unit: "unidades" },
          ],
        },
        {
          name: "Logistica",
          description: "Gestión de la cadena de suministro y distribución de productos.",
          okrs: [
            {
              objective: "Establecer una red logística global de alta eficiencia.",
              krs: [
                "Reducir el tiempo de entrega promedio global en un 10%.",
                "Aumentar la satisfacción del cliente con la entrega al 95%.",
              ],
            },
          ],
          indicators: [
            { name: "COSTO TRANSPORTE", value: 75000000, unit: "COP" },
            { name: "ENTREGAS A TIEMPO", value: 99.8, unit: "%" },
            { name: "ROTACIÓN INVENTARIO", value: 6.8, unit: "veces" },
          ],
        },
        {
          name: "Marketing",
          description: "Estrategias para el crecimiento de la marca y la adquisición de clientes.",
          okrs: [
            {
              objective: "Consolidar la marca como líder global y sostenible.",
              krs: [
                "Alcanzar 1 millón de seguidores en redes sociales globalmente.",
                "Lograr 500 menciones positivas en medios de comunicación.",
              ],
            },
          ],
          indicators: [
            { name: "TRÁFICO WEB", value: 140000, unit: "visitas" },
            { name: "LEADS GENERADOS", value: 6000, unit: "leads" },
          ],
        },
      ],
    },
  },
}
