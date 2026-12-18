import { InjectionToken } from '@angular/core';

/**
 * Configuration de l'application bureau.
 * Aucune valeur secrète ici : tout ce qui est livré au navigateur est public.
 */
export interface AppConfig {
  /** Adresse de l'API du backend (BackExpert). */
  readonly apiBaseUrl: string;
  /** Realm Keycloak qui délivre les jetons (OpenID Connect). */
  readonly keycloakIssuer: string;
  /** Client Keycloak de l'application bureau. */
  readonly keycloakClientId: string;
}

export const DEFAULT_APP_CONFIG: AppConfig = {
  apiBaseUrl: 'http://localhost:8080/api/v1',
  keycloakIssuer: 'http://localhost:8180/realms/aiautoexpert',
  keycloakClientId: 'web',
};

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG', {
  providedIn: 'root',
  factory: () => DEFAULT_APP_CONFIG,
});
