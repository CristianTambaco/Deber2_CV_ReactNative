import * as Print from "expo-print";

import * as FileSystem from "expo-file-system/legacy";

export const generateCVHtml = (cvData: any, base64Image?: string) => {
  const { personalInfo, education, experiences, skills } = cvData;

  return `
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          h1 { color: #2c3e50; }
          h2 { color: #3498db; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
          p { margin: 4px 0; }
          .profile-image {
            width: 120px;
            height: 120px;
            border-radius: 60px;
            object-fit: cover;
            margin-bottom: 20px;
          }
        </style>
      </head>
      <body>

      
        ${
          base64Image
            ? `<img class="profile-image" src="data:image/*;base64,${base64Image}" />`
            : ""
        }
        <h1>${personalInfo.fullName}</h1>
        <p>Email: ${personalInfo.email}</p>
        <p>Teléfono: ${personalInfo.phone}</p>
        <p>Ubicación: ${personalInfo.location}</p>

        ${personalInfo.summary ? `
          <h2>Resumen Profesional</h2>
          <p>${personalInfo.summary}</p>
        ` : ""}

        
        <h2>Experiencia</h2>
        ${experiences.map(
          (exp: any) => `
          <p><strong>${exp.position}</strong> en ${exp.company}</p>
          <p>${exp.startDate} - ${exp.endDate || "Actual"}</p>
          <p>${exp.description}</p>
        `
        ).join("")}

        <h2>Educación</h2>
        ${education.map(
          (edu: any) => `
          <p><strong>${edu.degree}</strong> - ${edu.institution}</p>
          <p>${edu.field} (${edu.graduationYear})</p>
        `
        ).join("")}

        <h2>Habilidades</h2>
        ${skills.map(
          (skill: any) => `
          <p>${skill.name} - ${skill.level}</p>
        `
        ).join("")}
      </body>
    </html>
  `;
};

export const generatePdf = async (cvData: any) => {
  let base64Image = "";

  try {
    const imageUri = cvData?.personalInfo?.profileImage;

    if (imageUri && imageUri.startsWith("file://")) {
      base64Image = await FileSystem.readAsStringAsync(imageUri, {
        encoding: 'base64',
      });
    }

  } catch (error) {
    console.warn("No se pudo convertir la imagen a base64:", error);
  }

  const html = generateCVHtml(cvData, base64Image);
  const { uri } = await Print.printToFileAsync({ html });

  return uri;
};
