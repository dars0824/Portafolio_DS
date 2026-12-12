export interface DiplomaPhoto {
  src: string;
  alt: string;
  type?: 'image' | 'pdf';
  href?: string;
}

const DIPLOMA_FOLDER = '/shared/fotos/diplomas';

const diplomaPath = (fileName: string): string => `${DIPLOMA_FOLDER}/${fileName}`;

/**
 * Vistas previas livianas (WebP de hasta 1000 px) generadas a partir de las de `public/shared`, que
 * no se tocan: los enlaces siguen abriendo el certificado original.
 */
const webPreview = (fileName: string): string => `/img/diplomas/${fileName}`;

export const CV_FILE_URL = diplomaPath('cv-darwin-sosa.pdf');

export const DIPLOMA_FILES = {
  seguridadInformatica: diplomaPath('seguridad-informatica.pdf'),
  angularFrontend: diplomaPath('angular-frontend.pdf'),
  programacionMovilIos: diplomaPath('movil-ios.pdf'),
  previewSeguridadInformatica: webPreview('preview-seguridad-informatica.webp'),
  itEssentials: diplomaPath('it-essentials.pdf'),
  previewItEssentials: webPreview('preview-it-essentials.webp'),
  ccna1: diplomaPath('ccna1.pdf'),
  previewCcna1: webPreview('preview-ccna1.webp'),
  ccnp: diplomaPath('ccnp.pdf'),
  previewCcnp: webPreview('preview-ccnp.webp'),
  cPlusPlus: diplomaPath('c-essentials.pdf'),
  previewCPlusPlus: webPreview('preview-c-essentials.webp'),
  administradorBasesDatos: diplomaPath('administrador-base-datos.pdf'),
  previewAdministradorBasesDatos: webPreview('preview-administrador-base-datos.webp'),
  previewAngularFrontend: webPreview('preview-angular-frontend.webp'),
  previewProgramacionMovilIos: webPreview('preview-movil-ios.webp'),
  fundamentosCiberseguridadBadge: webPreview('badge-fundamentos-ciberseguridad.webp'),
  previewFundamentosCiberseguridad: webPreview('preview-fundamentos-ciberseguridad.webp'),
  fundamentosCiberseguridadCert: diplomaPath('certificado-fundamentos-ciberseguridad.png')
} as const;
