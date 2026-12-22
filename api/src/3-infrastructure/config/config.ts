export interface IAppConfig {
  port: number;
  databaseUrl: string;
}

// Toda la configuración entra por variables de entorno. Si falta algo obligatorio, la app no arranca.
export const initConfig = (): IAppConfig => {
  const { PORT, DATABASE_URL } = process.env;
  if (!DATABASE_URL) {
    throw new Error('Falta la variable de entorno DATABASE_URL');
  }
  return {
    port: Number(PORT) || 3000,
    databaseUrl: DATABASE_URL
  };
};
