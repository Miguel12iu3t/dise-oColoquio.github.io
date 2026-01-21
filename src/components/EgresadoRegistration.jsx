import React, { useState } from 'react';

function EgresadoRegistration() {
  const [formData, setFormData] = useState({
    fullName: '',
    contactPhone: '',
    companyName: '',
    additionalEmail: '',
    faculty: '',
    career: '',
    generation: '',
    comments: '',
    hyper_ox: false,
    predik_data_driven: false,
    bmw: false,
    vauxoo: false,
    tracsa: false,
    grupo_pisa: false,
    forentec: false,
    mega: false,
    holcim: false,
    epam_system: false,
    pena_colorada: false,
    //feuc: false,
    customFaculty: '',
    customCareer: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [availableCareers, setAvailableCareers] = useState([]);

  const companies = [
    { id: 'hyper_ox', name: 'Hyper-OX' },
    { id: 'predik_data_driven', name: 'Predik Data-Driven' },
    { id: 'bmw', name: 'BMW GROUP Planta San Luis Potosí' },
    { id: 'vauxoo', name: 'VAUXOO' },
    { id: 'tracsa', name: 'TRACSA' },
    { id: 'grupo_pisa', name: 'Grupo PiSA' },
    { id: 'forentec', name: 'FORENTEC' },
    { id: 'mega', name: 'MEGA' },
    //{ id: 'talentucol', name: 'TalentUCol' },
    { id: 'holcim', name: 'HOLCIM' },
    { id: 'epam_system', name: 'EPAM System' },
    { id: 'pena_colorada', name: 'Peña Colorada' },
    //{ id: 'feuc', name: 'FEUC' },
  ];

  const facultyCareers = {
    "Facultad de Ingeniería Mecánica y Eléctrica": [
      "Ingeniería Mecánica Eléctrica",
      "Ingeniería en Sistemas Electrónicos y Telecomunicaciones",
      "Ingeniería en Computación Inteligente",
      "Ingeniería en Mecatrónica",
    ],
    "Facultad de Ciencias Químicas": [
      "Químico Farmacéutico Biólogo",
      "Ingeniero Químico en Alimentos",
      "Ingeniería Química Metalúrgica",
    ],
    "Facultad de Ingeniería Civil": [
      "Ingeniería Civil",
      "Ingeniero Topógrafo Geomático",
    ],
    "Facultad de Arquitectura y Diseño": [
      "Licenciatura en Arquitectura",
      "Licenciatura en Diseño Gráfico",
      "Licenciatura en Diseño Industrial",
    ],
    "Facultad de Ingeniería Electromecánica": [
      "Ingeniero Mecánico Electricista",
      "Ingeniería en Tecnologías Electrónicas",
      "Ingeniería en Mecatrónica",
      "Ingeniería de Software",
    ],
    "Facultad de Telemática": [
      "Ingeniería en Tecnologías de Internet",
      "Ingeniería de Software",
    ],
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "faculty") {
      setFormData({ ...formData, faculty: value, career: '', customFaculty: '', customCareer: '' });
      setAvailableCareers(facultyCareers[value] || []);
    } else if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://apicoloquio.serpentixs.com/egresados', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          celular: formData.contactPhone,
          nombre: formData.fullName,
          empresa: formData.companyName,
          correo_aux: formData.additionalEmail,
          facultad: formData.faculty === "Otra Facultad" ? formData.customFaculty : formData.faculty,
          carrera: formData.faculty === "Otra Facultad" ? formData.customCareer : formData.career,
          generacion: formData.generation,
          comentarios: formData.comments,
          hyper_ox: formData.hyper_ox,
          predik_data_driven: formData.predik_data_driven,
          bmw: formData.bmw,
          vauxoo: formData.vauxoo,
          tracsa: formData.tracsa,
          grupo_pisa: formData.grupo_pisa,
          forentec: formData.forentec,
          mega: formData.mega,
          //talentucol: formData.talentucol,
          holcim: formData.holcim,
          epam_system: formData.epam_system,
          pena_colorada: formData.pena_colorada,
          //feuc: formData.feuc,
        }),
      });

      if (response.ok) {
        console.log('Registro enviado con éxito');
        setIsSubmitted(true);
      } else {
        console.error('Error al enviar el registro');
      }
    } catch (error) {
      console.error('Error en la solicitud:', error);
    }
  };

  return (
    <div className="form-container">
      {!isSubmitted ? (
        <>
          <h1>Registro de Egresados</h1>
          <p className="welcome-message">
            Bienvenido al registro de egresados del Coloquio 2025. Por favor, completa los siguientes campos para registrarte.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Nombre completo:</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Ejemplo: (Nombre (es) - Apellido (s))"
                pattern="^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$" // Solo letras, espacios y acentos
                title="El nombre solo puede contener letras, espacios y acentos"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contactPhone">Teléfono de contacto:</label>
              <input
                type="tel"
                id="contactPhone"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                placeholder="Ingresa tu número de teléfono"
                maxLength="10" // Limita a 10 caracteres
                pattern="[0-9]{10}" // Asegura que solo se acepten 10 dígitos
                title="El número de teléfono debe contener exactamente 10 dígitos"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="companyName">Empresa:</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Ingresa el nombre de tu empresa"
              />
            </div>
            <div className="form-group">
              <label htmlFor="additionalEmail">Correo adicional:</label>
              <input
                type="email"
                id="additionalEmail"
                name="additionalEmail"
                value={formData.additionalEmail}
                onChange={handleChange}
                placeholder="Ingresa un correo adicional"
              />
            </div>
            <div className="form-group">
              <label htmlFor="faculty">Facultad:</label>
              <select
                id="faculty"
                name="faculty"
                value={formData.faculty}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona tu facultad</option>
                {Object.keys(facultyCareers).map((faculty) => (
                  <option key={faculty} value={faculty}>
                    {faculty}
                  </option>
                ))}
                <option value="Otra Facultad">Otra Facultad</option>
              </select>
            </div>

            {formData.faculty === "Otra Facultad" && (
              <div className="form-group">
                <label htmlFor="customFaculty">Escribe el nombre de la facultad:</label>
                <input
                  type="text"
                  id="customFaculty"
                  name="customFaculty"
                  value={formData.customFaculty || ""}
                  onChange={handleChange}
                  placeholder="Ingresa el nombre de la facultad"
                  pattern="^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$" // Solo letras, espacios y acentos
                  title="El nombre de la facultad solo puede contener letras, espacios y acentos"
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="career">Carrera:</label>
              {formData.faculty === "Otra Facultad" ? (
                <input
                  type="text"
                  id="customCareer"
                  name="customCareer"
                  value={formData.customCareer || ""}
                  onChange={handleChange}
                  placeholder="Ingresa el nombre de la carrera"
                  pattern="^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$" // Solo letras, espacios y acentos
                  title="El nombre de la carrera solo puede contener letras, espacios y acentos"
                  required
                />
              ) : (
                <select
                  id="career"
                  name="career"
                  value={formData.career}
                  onChange={handleChange}
                  required
                  disabled={!formData.faculty}
                >
                  <option value="">Selecciona tu carrera</option>
                  {availableCareers.map((career) => (
                    <option key={career} value={career}>
                      {career}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="generation">Generación:</label>
              <input
                type="text"
                id="generation"
                name="generation"
                value={formData.generation}
                onChange={handleChange}
                placeholder="Ejemplo: 2015-2020"
                required
              />
            </div>
            <div className="form-group">
              <label>Conferencias de Empresas a las que deseas asistir:</label>
              <div className="checkbox-container">
                {companies.map((company) => (
                  <div key={company.id} className="checkbox-group">
                    <input
                      type="checkbox"
                      id={company.id}
                      name={company.id}
                      checked={formData[company.id]}
                      onChange={handleChange}
                    />
                    <label htmlFor={company.id}>{company.name}</label>
                  </div>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="comments">Comentarios:</label>
              <textarea
                id="comments"
                name="comments"
                value={formData.comments}
                onChange={handleChange}
                placeholder="Escribe tus comentarios aquí"
                rows="4"
                style={{ width: '100%', height: '80px' }}
              />
            </div>
            <div className="form-group">
              <p className="warning-message" style={{ color: 'red', fontWeight: 'bold', marginTop: '1rem' }}>
                Consejo: Verifica que tus datos estén bien escritos antes de registrarte.
              </p>
              <button type="submit" className="submit-button">Registrar</button>
            </div>
          </form>
        </>
      ) : (
        <div className="thank-you-message">
          <h1>¡Gracias por registrarte!</h1>
          <p>Tu registro ha sido enviado con éxito.</p>
        </div>
      )}
    </div>
  );
}

export default EgresadoRegistration;