/**
 * Module Dossiers.
 *
 * <p>Les autres modules n'utilisent que les types de ce paquet (façade) ou les
 * événements qu'il publie ; ses sous-paquets sont internes.
 */
@ApplicationModule(displayName = "Dossiers", allowedDependencies = { "offices", "vehicles" })
package tn.aiautoexpert.claims;

import org.springframework.modulith.ApplicationModule;
