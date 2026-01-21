import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import SectionImg from './components/SectionImg';
import Tables from './components/Tables'
import Menu from './components/Menu';
import StudentRegistration from './components/StudentRegistration';
import EgresadoRegistration from './components/EgresadoRegistration';
import Footer from './components/Footer';
import TableImage from './components/TablesImage';


function App() {
  const [showMenu, setShowMenu] = useState(false);
  const [showStudentRegistration, setShowStudentRegistration] = useState(false);
  const [showEgresadoRegistration, setShowEgresadoRegistration] = useState(false);

  //Lista de navbar
  const links = [
    { label: 'Inicio', link: '#', onClick: () => setShowMenu(false)},
    { label: 'Objetivo', link: '#objetivo', onClick: () => setShowMenu(false) },
    { label: 'Empresas', link: '#empresas', onClick: () => setShowMenu(false) },
    { label: 'Eventos', link: '#eventos', onClick: () => setShowMenu(false) },
    { label: 'Entrevistas y reclutamientos', link: '#entrevistas', onClick: () => setShowMenu(false) },
    { label: 'Comité organizador', link: '#comite' , onClick: () => setShowMenu(false)},
    { label: 'Regístrate', link: '#', onClick: () => {setShowMenu(true); setShowStudentRegistration(false); setShowEgresadoRegistration(false)}},
  ]

  // Lista de nombres de empresas
  const companyNames = [ 'hiper-ox.png', 'PREDIK.webp', 'BMW.png', 'VAUXOO.png', 'grupo-tracsa.png', 'GrupoPiSA.jpg', 'FORENTEC.jpg', 'mega.jpg','TALENTUCOL.png', 'logotipo-holcim.jpg.webp', 'EPAM_LOGO_Black.png',  'peñaColorada.png', 'FEUC-UCOL.jpg'];

  // Generar automáticamente los objetos para SectionImg
  const companyImages = companyNames.map((name) => ({
    src: `/Images/Companies/${name}`,
  }));
  // Tablas de informacion de evento por dia
  const scheduleData = {
    headers: ['Hora', 'Ponente','Imagen', 'Conferencia', 'Modera'],
    rows: [
      ['09:00 a 9:30 hrs.', 'INAUGURACIÓN', '', '', 'Juan Carlos Gómez Ramírez'],
      [
        '09:45 a 10:30 hrs.',
        <>
          Sheyla Ramirez
          <br />
          <br></br>
          Empresa: <b>Hyperox Soluciones de Ciberseguridad</b>
        </>,
        <TableImage images={[{ src: '/Images/ponentes/Sheyla Ramirez (2).png', label: ''}]} />,
        <>
          Conferencia: HYPER-OX Ciberseguridad y Nube para fortalecer tu Negocio
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Martha Xóchitl Nava Bautista',
      ],
      ['RECESO', '', '', '', ''],
      [
        '11:00 a 11:45 hrs.',
        <>
          Ricardo Díaz Crötte
          <br />
          Julia Fernanda Llamas Alcaraz
          <br />
          <br></br>
          Empresa: <b>PREDIK Data-Driven</b>
        </>,
        <TableImage images={[
          { src: '/Images/ponentes/RICARDODIAZ.png', label:''},
          { src:'/Images/ponentes/JULIALLAMAS (1).png', label:''}]} />,
        <>
          Conferencia:  Innovación con Big Data: Cómo agregar valor a las empresas a través de datos.
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Luis Eduardo Morán López',
      ],
      [
        '12:00 a 12:45 hrs.',
        <>
          Alejandro Andrade
          <br />
          <br></br>
          Empresa: <b>BMW Group Planta San Luis Potosí</b>
        </>,
        <TableImage images={[{ src: '/Images/ponentes/Foto_Alex_BMW.jpg', label: '' }]} />,
        <>
          Conferencia : Oportunidades en BMW Group Planta San Luis Potosí	
          <br />
          <br></br>
          Modalidad: Virtual
        </>,
        'Carlos Alberto Torres Cantero',
      ],
      [
        '13:00 a 14:00 hrs.',
        <>
          Daniel Sánchez
          <br />
          <br></br>
          Empresa: <b>VAUXOO</b>
        </>,
        <TableImage images={[{ src: '/Images/ponentes/DanielSanchez.jpg', label: '' }]} />,
        <>
          Conferencia: Así fue como me hice profesional
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Laura Sanely Gaytán Lugo',
      ],
    ],
  };

  const scheduleDataThursday = {
    headers: ['Hora', 'Ponente','Imagen', 'Conferencia', 'Modera'],
    rows: [
      [
        '10:00 a 10:45 hrs.',
        <>
          Dariana Fuentevilla
          <br />
          Irvin Velazquez
          <br />
          <br></br>
          Empresa: <b>TRACSA</b>
        </>,
        <TableImage images={[
          { src: '/Images/ponentes/Dariana_Fuentevilla.png', label:''},
          { src:'/Images/ponentes/Irvin Velazquez.jpg', label:''}]} />,
        <>
          Conferencia: ¡Conoce Grupo Tracsa!
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Gilberto Villalobos Llamas',
      ],
      ['RECESO', '', '', '', ''],
      [
        '11:15 a 12:00 hrs.',
        <>
          Diana Astrid Domínguez Herrera
          <br />
          <br></br>
          Empresa: <b>Grupo PiSA</b>
        </>,
        <TableImage images={[{src: '/Images/ponentes/Diana_Astrid_Dominguez_Herrera.png', label: ''}]} />,
        <>
          Conferencia: Claves del Éxito en la Industria: Mantenimiento, Innovación y Talento
          <br />
          <br></br>
          Modalidad: Virtual
        </>,
        'Gilberto Villalobos Llamas',
      ],
      [
        '12:15 a 13:00 hrs.',
        <>
          Ana Paulina González Membrila
          <br />
          <br></br>
          Empresa: <b>FORENTEC</b>
        </>,
        <TableImage images={[{ src: '/Images/ponentes/Forentec_ImagenPonente.png', label: '' }]} />,
        <>
          Conferencia: E-Radar
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Walter A. Mata López',
      ],
      [
        '13:00 a 14:00 hrs.',
        <>
          Armando Hernández Razo
          <br />
          <br></br>
          Empresa: <b>MEGA</b>
        </>,
        <TableImage images={[]} />,
        <>
          Conferencia: Redes Inteligentes - El reto de la ingeniería en México
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Miguel Ángel Moya Mendoza',
      ],
    ],
  };

  const scheduleDataFriday = {
    headers: ['Hora', 'Ponente', 'Imagen', 'Conferencia', 'Modera'],
    rows: [
      [
        '9:00 a 10:00 hrs.',
        <>
          Libia Zulema Villegas Félix
          <br />
          <br></br>
          Empresa: <b>Talent UCOL</b>
        </>,
        <TableImage images={[]} />,
        <>
          Conferencia: "Presentación de plataforma Talent UCOL"
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        '',
      ],
      [
        '10:00 a 10:45 hrs.',
        <>
          Mayte Martínez Anguiano
          <br />
          <br></br>
          Empresa: <b>HOLCIM</b>
        </>,
        <TableImage images={[]} />,
        <>
          Conferencia
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Luis Eduardo Morán López',
      ],
      ['RECESO', '', '', '', ''],
      [
        '11:00 a 11:30 hrs.',
        <>
          Alejandro Robelo                  
          <br />
          Senior Software Engineer
          <br />
          <br></br>
          Empresa: <b>EPAM System</b>
        </>,
        <TableImage images={[{ src: '/Images/ponentes/AlejandroRobelo.jpg', label: '' }]} />,
        <>
          Conferencia: The Magic of Prompt Engineering in the World of AI
          <br />
          <br></br>
          Modalidad: Virtual
        </>,
        'Martha Elizabeth Evangelista Salazar',
      ],
      [
        '11:45 a 12:15 hrs.',
        <>
          Juan José Fruto Ramírez
          <br />
          <br></br>
          Empresa: <b>EPAM System</b>
        </>,
        <TableImage images={[{ src: '/Images/ponentes/Juan_Jose_Fruro.png', label: ''}]} />,
        <>
          Conferencia: Del hola mundo a entrar a una empresa global tecnológica
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Martha Elizabeth Evangelista Salazar',
      ],
      [
        '12:15 a 13:00 hrs.',
        <>
          Marco Antonio Hernández Vázquez 
          <br />
          <br></br>
          Empresa: <b>Peña Colorada</b>
        </>,
        <TableImage images={[{ src: '/Images/ponentes/Marco_Antonio_Hernández.png', label: '' }]} />,
        <>
          Conferencia: KPI's y Herramientas para el análisis de datos de mantenimiento.
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Gilberto Villalobos Llamas',
      ],
      [
        '13:00 a 14:00 hrs.',
        <>
          Carolina Venegas Ochoa
          <br />
          <br></br>
          Empresa: <b>FEUC</b>
        </>,
        <TableImage images={[]} />,
        <>
          Conferencia: "FEUC: una conexión entre los egresados y los sectores social, productivo y público"
          <br />
          <br></br>
          Modalidad: Presencial
        </>,
        'Miguel Ángel Moya Mendoza',
      ],
    ],
  };

  // Tabla de entrevistas y reclutamientos
  const recruitmentSchedule = {
    headers: ['Fecha', 'Hora', 'Empresa', 'Lugar'],
    rows: [
      [
        'Miércoles 4 de junio',
        '14:00 a 16:00 hrs',
        'Hyper-OX',
        'FIME - Cubículos Laboratorio de Ciencia de Datos',
      ],
      [
        'Miércoles 4 de junio',
        '14:00 a 16:00 hrs',
        'Predik Data Driven',
        'FIME - Cubículos Laboratorio de Ciencia de Datos',
      ],
      [
        'Jueves 5 de junio',
        '14:00 a 16:00 hrs',
        'TRACSA',
        'FIME - Laboratorio de Cómputo',
      ],
      [
        'Jueves 5 de junio',
        '14:00 a 16:00 hrs',
        'PiSA',
        'FIME - Laboratorio de Matemáticas',
      ],
      [
        'Jueves 5 de junio',
        '14:00 a 16:00 hrs',
        'FORENTEC',
        'FIME - Cubículos Laboratorio de Ciencia de Datos',
      ],
      [
        'Jueves 5 de junio',
        '14:00 a 16:00 hrs',
        'MEGA',
        'FIME - Cubículos Laboratorio de Ciencia de Datos',
      ],
      [
        'Viernes 6 de junio',
        '14:00 a 16:00 hrs',
        'HOLCIM',
        'FIME - Cubículos Laboratorio de Ciencia de Datos',
      ],
      [
        'Viernes 6 de junio',
        '14:00 a 16:00 hrs',
        'EPAM System',
        'FIME - Laboratorio de Cómputo',
      ],
      [
        'Viernes 6 de junio',
        '14:00 a 16:00 hrs',
        'Peña Colorada',
        'FIME - Laboratorio de Matemáticas',
      ],
    ],
  };

  // Agrupar entrevistas por día
  const groupedRecruitmentSchedule = Object.entries(
    recruitmentSchedule.rows.reduce((acc, [fecha, hora, empresa, lugar]) => {
      if (!acc[fecha]) acc[fecha] = [];
      acc[fecha].push({ hora, empresa, lugar });
      return acc;
    }, {})
  );

  // Lista de imagenes del comite
  const comiteNames = [
    { src: '/Images/Comite/Victor.jpg', label: 'Dr. Víctor Hugo Castillo Topete' },
    { src: '/Images/Comite/Martha.jpg', label: 'M. en C. Martha Elizabeth Evangelista Salazar' },
    { src: '/Images/Comite/Walter.jpeg', label: 'Dr. Walter Alexander Mata López' },
    { src: '/Images/Comite/Cantero.png', label: 'Dr. Carlos Alberto Torres Cantero' },
    { src: '/Images/Comite/Gilberto.png', label: 'Dr. Gilberto Villalobos Llamas' },
    { src: '/Images/Comite/Marcelo.jpeg', label: 'Dr. Fermín Marcelo Maciel Barbosa' },
  ];


  // Array de elementos para la lista
  const comiteTecnico = [
    'Mtro. Elias Valencia Valencia',
    'Mtro. Juan Carlos Gómez Ramírez',
    'Dra. Laura Sanely Gaytán Lugo',
    'Dr. Pablo Armando Álcaraz Valencia',
    'Dr. Leonel Soriano Equigua',
    'Dr. José Luis Álvarez Flores',
    'Mtro. Owaldo Carrillo Zepeda',
    'Dr. Antonio Concha Sánchez',
    'Mtra. Martha Xóchitl Nava Bautista',
    'Mtro. Luis Eduardo Morán López',
    'Mtra. Brenda Cerratos Abdalá',
    'Mtro. Miguel Ángel Moya Mendoza',
    'Mtro. Manfredo Paredes Jacquez',
    'Dra. Selene Cárdenas Rodríguez',
    'Licda. Ana Lucía Álvarez Lugo',
    'Lic. Hugo Giovanny Batista Castro',
  ]

  const staffEstudiantes = [
    'Miguel Angel Gómez Candelario',
    'Jetzael Yeray Anguiano Solis',
    'Citlalli Sarai Rivera Escareño',
  ]

  //hola
  return (
    <>
      <Navbar links={links} />
      <div className="image-below-navbar">
        <img
          src="/Images/University/logoUDC-horizontal.png"
          alt="Universidad de Colima"
        />
      </div>
      
      {showMenu ? (
        showStudentRegistration ? (
          // Formulario de Registro de Estudiantes
          <section className="section">
            <StudentRegistration />
          </section>
        ) : showEgresadoRegistration ? (
          // Formulario de Registro de Egresados
          <section className="section">
            <EgresadoRegistration />
          </section>
        ) : (
          // Formulario Menu
          <section className="section">
            <Menu
              onStudentClick={() => {
                setShowStudentRegistration(true);
                setShowMenu(true);
              }}
              onEgresadoClick={() => {
                setShowEgresadoRegistration(true);
                setShowMenu(true);
              }}
            />
          </section>
        )
      ) : (
        <>
        <section className="section">
          <img
          src="/Images/University/logoColoquio2025.png"
          alt="Coloquio de Vinculación Profesional 2025"
          className="centered-image"
          />
          <p className='section-text'>
            La Facultad de Ingeniería Mecánica y Eléctrica, extiende una cordial invitación a 
            participar en el <b>Coloquio de Vinculación Profesional (CVP 2025)</b>, que tiene como finalidad 
            brindar un espacio para identificar áreas de oportunidad de vinculación Empresa-Universidad, 
            a través de la estancia profesional o laboral.
            <br></br>
            <br></br>
            El evento va dirigido a estudiantes y egresadas(os) de la facultad, y se llevará a cabo del 4 al 6 de junio 
            del presente año.
          </p>
        </section>
        <section className="section">
          
          <h2 id="objetivo" className="section-title">Objetivo General</h2>
          <p className="section-text">
            El objetivo del Coloquio es proporcionar un entorno propicio para que las y los 
            estudiantes que están a punto de graduarse conozcan las ventajas que ofrecen las
            empresas, identifiquen oportunidades en el ámbito de estancias profesionales o 
            empleo, y comprendan los procedimientos necesarios para ser admitidos en dichas
            organizaciones.
            <br></br>
            <br></br>
            Además, el Coloquio busca fomentar la interacción entre la comunidad estudiantil 
            y las empresas, promoviendo un espacio de networking donde permita establecer 
            contactos y relaciones profesionales favorables para su desarrollo profesional futuro.
            <br></br>
            <br></br>
            Durante el evento, se llevarán a cabo presentaciones por parte de representantes
            de diferentes empresas, quienes compartirán información sobre sus programas de 
            estancias profesionales, oportunidades laborales y requisitos de selección.       
          </p>
        </section>
          <SectionImg
            id='empresas'
            title="Empresas Participantes"
            images={companyImages}
            circle={false}
          />
          <div>
            <h2 id="eventos" className="section-title">Programa del Evento</h2>
            <h2 className='section-title-2'>Del 4 al 6 de junio</h2>
            <h2 className='section-title-2'>Auditorio Mtro. Ricardo Pineda Larios</h2>
            <h3 className='section-title-3'>Miercoles 4 de Junio:</h3>
            <Tables headers={scheduleData.headers} data={scheduleData.rows} />
            <h3 className='section-title-3'>Jueves 5 de Junio:</h3>
            <Tables headers={scheduleDataThursday.headers} data={scheduleDataThursday.rows} />
            <h3 className='section-title-3'>Viernes 6 de Junio:</h3>
            <Tables headers={scheduleDataFriday.headers} data={scheduleDataFriday.rows} />
          </div>
          <div>
          <h2 id="entrevistas" className="section-title">Entrevistas y Reclutamientos</h2>
          {groupedRecruitmentSchedule.map(([fecha, entrevistas], index) => (
            <div key={index}>
              <h3 className="section-title-3">{fecha}</h3>
              <Tables
                headers={['Hora', 'Empresa', 'Lugar']}
                data={entrevistas.map(({ hora, empresa, lugar }) => [hora, empresa, lugar])}
              />
            </div>
          ))}
          </div>
          <SectionImg
            id='comite'
            title="Comité Organizador"
            images={comiteNames}
            circle={true}
          />

          <section className="section" id="comiteTecnico">
            <h2 className="section-title">Comité Técnico</h2>
            <div className="comite-tecnico-container">
              <ul className="comite-tecnico-list">
                {comiteTecnico.map((nombre, index) => (
                  <li key={index} className="comite-tecnico-item">
                    {nombre}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section" id="staff">
            <h2 className="section-title">Staff de Estudiantes</h2>
            <div className="staff-container">
              <ul className="staff-list">
                {staffEstudiantes.map((nombre, index) => (
                  <li key={index} className="staff-item">
                    {nombre}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div><Footer /></div>
        </>
      )}
      
    </>
  )
}

export default App
