/** Rôles définis dans Keycloak (ticket P1-05). */
export type Role = 'SECRETARY' | 'EXPERT' | 'MANAGER' | 'ADMIN';

export const ROLE_LABELS: Readonly<Record<Role, string>> = {
  SECRETARY: 'Secrétaire',
  EXPERT: 'Expert',
  MANAGER: 'Responsable',
  ADMIN: 'Administrateur',
};

/** Bureau d'expertise auquel l'utilisateur a accès. */
export interface Office {
  readonly id: string;
  readonly name: string;
}

export interface CurrentUser {
  readonly username: string;
  readonly displayName: string;
  readonly roles: readonly Role[];
  readonly offices: readonly Office[];
}
