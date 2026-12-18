package tn.aiautoexpert;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;

import org.junit.jupiter.api.Test;

import com.tngtech.archunit.core.domain.JavaClasses;
import com.tngtech.archunit.core.importer.ClassFileImporter;
import com.tngtech.archunit.core.importer.ImportOption;

/**
 * Règles de l'architecture hexagonale, à l'intérieur de chaque module :
 * domain ← application ← api / infrastructure.
 */
class HexagonalArchitectureTests {

    private static final JavaClasses CLASSES = new ClassFileImporter()
        .withImportOption(ImportOption.Predefined.DO_NOT_INCLUDE_TESTS)
        .importPackages("tn.aiautoexpert");

    @Test
    void domainIsPure() {
        noClasses().that().resideInAPackage("..domain..")
            .should().dependOnClassesThat().resideInAnyPackage(
                "..application..", "..infrastructure..", "..api..",
                "org.springframework..", "jakarta.persistence..", "jakarta.servlet..")
            .because("le modèle métier ne doit dépendre ni de Spring, ni de la base, ni du web")
            .allowEmptyShould(true)
            .check(CLASSES);
    }

    @Test
    void applicationDoesNotDependOnAdapters() {
        noClasses().that().resideInAPackage("..application..")
            .should().dependOnClassesThat().resideInAnyPackage("..infrastructure..", "..api..")
            .because("les cas d'usage passent par des ports, pas par les adaptateurs")
            .allowEmptyShould(true)
            .check(CLASSES);
    }

    @Test
    void apiDoesNotUseInfrastructure() {
        noClasses().that().resideInAPackage("..api..")
            .should().dependOnClassesThat().resideInAPackage("..infrastructure..")
            .because("les contrôleurs appellent les cas d'usage, pas la base directement")
            .allowEmptyShould(true)
            .check(CLASSES);
    }

}
