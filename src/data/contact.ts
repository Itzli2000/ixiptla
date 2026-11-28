import type { ContactPageData } from '../types/contact';
import type { Language } from '../types';

export function getContactData(lang: Language): ContactPageData {
  return lang === 'es' ? contactDataEs : contactDataEn;
}

export const contactDataEs: ContactPageData = {
  hero: {
    title: 'Contacto',
    subtitle: 'Museo Virtual Ixiptla',
    description: 'Escríbenos si tienes preguntas sobre las piezas, encontraste un error en la información, quieres usar los modelos con fines educativos o tienes un problema técnico con el sitio.'
  },
  breadcrumb: {
    home: 'Inicio',
    contact: 'Contacto'
  },
  contactInfo: {
    introduction: {
      title: 'Conecta con Nosotros',
      description: 'Ixiptla es un proyecto personal de divulgación del patrimonio cultural mesoamericano. Nos encanta conectar con investigadores, docentes, estudiantes y personas interesadas en el arte prehispánico.'
    },
    methods: [
      {
        id: 'email',
        type: 'email',
        title: 'Correo Electrónico',
        value: 'ariel.molina.dev@gmail.com',
        icon: 'mdi:email',
        href: 'mailto:ariel.molina.dev@gmail.com',
        description: 'La forma más rápida de contactarnos para consultas generales, soporte técnico o colaboraciones.'
      },
      {
        id: 'response-time',
        type: 'phone',
        title: 'Tiempo de Respuesta',
        value: 'Unos días',
        icon: 'mdi:clock-outline',
        description: 'Es un proyecto personal, así que respondemos en cuanto podemos, normalmente en unos días.'
      },
      {
        id: 'location',
        type: 'address',
        title: 'Ubicación del Proyecto',
        value: 'México',
        icon: 'mdi:map-marker',
        description: 'Proyecto desarrollado en México, dedicado a la divulgación del patrimonio cultural mesoamericano.'
      }
    ],
    reasons: [
      {
        id: 'research',
        title: 'Consultas de Investigación',
        description: 'Si investigas o estudias culturas mesoamericanas, con gusto platicamos.',
        icon: 'mdi:book-open-variant',
        examplesTitle: 'Ejemplos:',
        examples: [
          'Solicitudes de información sobre artefactos específicos',
          'Correcciones o fuentes sobre los datos de las piezas',
          'Preguntas sobre cómo se hicieron los modelos 3D'
        ]
      },
      {
        id: 'technical',
        title: 'Soporte Técnico',
        description: 'Asistencia con problemas técnicos, visualización 3D y accesibilidad del sitio.',
        icon: 'mdi:cog',
        examplesTitle: 'Ejemplos:',
        examples: [
          'Problemas con la visualización de modelos 3D',
          'Reportes de errores o bugs',
          'Sugerencias de mejoras técnicas',
          'Problemas de accesibilidad'
        ]
      },
      {
        id: 'educational',
        title: 'Uso Educativo',
        description: 'Si quieres usar los modelos en una clase o actividad de divulgación sin fines comerciales.',
        icon: 'mdi:school',
        examplesTitle: 'Ejemplos:',
        examples: [
          'Uso en clases o talleres',
          'Recursos para docentes',
          'Proyectos de divulgación cultural'
        ]
      },
      {
        id: 'partnerships',
        title: 'Colaboraciones',
        description: 'Ixiptla es un proyecto independiente, abierto a colaborar con museos, universidades y organizaciones culturales.',
        icon: 'mdi:handshake',
        examplesTitle: 'Ejemplos:',
        examples: [
          'Propuestas de colaboración',
          'Proyectos de digitalización',
          'Eventos y exposiciones virtuales'
        ]
      }
    ],
    responseTime: {
      title: 'Tiempo de Respuesta',
      description: 'Normalmente respondemos en unos días.'
    }
  }
};

export const contactDataEn: ContactPageData = {
  hero: {
    title: 'Contact',
    subtitle: 'Ixiptla Virtual Museum',
    description: 'Write to us if you have questions about the pieces, spotted an error in the information, want to use the models for educational purposes, or have a technical problem with the site.'
  },
  breadcrumb: {
    home: 'Home',
    contact: 'Contact'
  },
  contactInfo: {
    introduction: {
      title: 'Connect with Us',
      description: 'Ixiptla is a personal project to share Mesoamerican cultural heritage. We love connecting with researchers, educators, students, and anyone interested in pre-Hispanic art.'
    },
    methods: [
      {
        id: 'email',
        type: 'email',
        title: 'Email',
        value: 'ariel.molina.dev@gmail.com',
        icon: 'mdi:email',
        href: 'mailto:ariel.molina.dev@gmail.com',
        description: 'The fastest way to reach us for general inquiries, technical support, or collaborations.'
      },
      {
        id: 'response-time',
        type: 'phone',
        title: 'Response Time',
        value: 'A few days',
        icon: 'mdi:clock-outline',
        description: 'This is a personal project, so we reply as soon as we can, usually within a few days.'
      },
      {
        id: 'location',
        type: 'address',
        title: 'Project Location',
        value: 'Mexico',
        icon: 'mdi:map-marker',
        description: 'Project developed in Mexico, dedicated to sharing Mesoamerican cultural heritage.'
      }
    ],
    reasons: [
      {
        id: 'research',
        title: 'Research Inquiries',
        description: 'If you research or study Mesoamerican cultures, we would be glad to talk.',
        icon: 'mdi:book-open-variant',
        examplesTitle: 'Examples:',
        examples: [
          'Requests for information about specific artifacts',
          'Corrections or sources for the pieces\' data',
          'Questions about how the 3D models were made'
        ]
      },
      {
        id: 'technical',
        title: 'Technical Support',
        description: 'Assistance with technical issues, 3D visualization, and site accessibility.',
        icon: 'mdi:cog',
        examplesTitle: 'Examples:',
        examples: [
          'Issues with 3D model visualization',
          'Bug reports and error reporting',
          'Technical improvement suggestions',
          'Accessibility concerns'
        ]
      },
      {
        id: 'educational',
        title: 'Educational Use',
        description: 'If you want to use the models in a class or a non-commercial outreach activity.',
        icon: 'mdi:school',
        examplesTitle: 'Examples:',
        examples: [
          'Use in classes or workshops',
          'Resources for educators',
          'Cultural outreach projects'
        ]
      },
      {
        id: 'partnerships',
        title: 'Collaborations',
        description: 'Ixiptla is an independent project, open to collaborating with museums, universities, and cultural organizations.',
        icon: 'mdi:handshake',
        examplesTitle: 'Examples:',
        examples: [
          'Collaboration proposals',
          'Digitization projects',
          'Virtual events and exhibitions'
        ]
      }
    ],
    responseTime: {
      title: 'Response Time',
      description: 'We usually reply within a few days.'
    }
  }
};