
## Testing Recap 
## --------------------------------------------------------------------------------------------------------------------------
 les tests sont dans le composant dans un fichier spec.ts

 pour lancer les tests nous utilisons la commande :
    
    ng test

cette commande peut prendre plusieurs paramètres : 

    --watch ou -w	Active/désactive le mode watch (tests relancés à chaque modification).
    Ex : --watch=false pour exécuter les tests une seule fois.

    --browsers	Spécifie les navigateurs à utiliser pour les tests
    Ex : --browsers=ChromeHeadless

    --code-coverage ou --coverage	Génère un rapport de couverture de code
    Ex : --code-coverage=true

    --source-map	Génère les sourcemaps pour un meilleur débogage

    --reporters	Choisit les reporters Karma (sortie dans la console ou dans des fichiers)

    --main	Fichier principal du test (par défaut src/test.ts)

    --karma-config	Spécifie un autre fichier de configuration Karma
    Ex : --karma-config=./karma.custom.conf.js

    --poll	Définit l'intervalle de polling (en ms) quand le mode watch est actif (utile pour certains systèmes de fichiers)

    --progress	Active/désactive l'affichage de la progression.

## --------------------------------------------------------------------------------------------------------------------------

##  les fonctions de test

#   describe :
    C’est une suite de tests : un bloc logique regroupant des tests liés

    Sert à organiser les tests par fonctionnalité, composant ou classe

    Peut être imbriqué dans un autre describe

#   beforeEach(callback : () => void )

    Cette fonction est exécutée avant chaque test (it) de la suite

    Elle permet de réinitialiser l'environnement, créer des objets, initialiser Angular TestBed, etc

#   afterEach(callback: () => void)

    Exécutée après chaque test, utile pour faire du nettoyage (données temporaires, désabonnements, etc.).

    Moins utilisée que beforeEach mais importante dans certains cas.

#   it(expectation: string, callback: () => void)

    C’est un test individuel (une spécification)

    Le premier argument est une description claire du comportement attendu

    Le second est une fonction qui contient le test lui-même

#   expect<T>(valeur: T)

    Sert à formuler des assertions : vérifier qu’une valeur correspond à ce qui est attendu.

    On l'associe à un "matcher" (toBe(), toEqual(), toBeTruthy(), etc.)

    toBe(expected: any)
    toEqual(expected: any)
    toBeGreaterThan[OrEqual](expected: any)
    toBeLessThan[OrEqual](expected: any)
    toContain(expected: any)
    toBeNull()
    toBeTrue()
    toBeFalse()
    toBeTruthy()
    toBeFalsy()
    toHaveBeenCalled[With]([expected]: any)

## --------------------------------------------------------------------------------------------------------------------------

#   TestBed : permet de simuler un environnement pour les tests

    il sert a configurer , compiler et manipuler le composant ou service 

#  TestBed.compileComponents(): Promise<void>

    Compile les composants (template HTML + logique TypeScript) asynchrones
    Nécessaire pour les tests de composants avec des templates.

    Toujours pour les tests de composants

    Pas nécessaire pour les services ou les pipes

#  TestBed.createComponent<T>(component: Type<T>) : ComponentFixture<T>

    Crée une fixture ,  un objet qui contient tout ce dont on a besoin pour tester un composant :

    componentInstance : l'instance de la classe du composant

    nativeElement : l'élément DOM réel généré

    detectChanges() : déclenche la détection des changements (comme Angular le ferait automatiquement)


#  TestBed.inject<T>(token: Type<T>): T  ( ancienne méthode TestBed.get() )

    Récupère une instance d’un service ou d’un token injecté.

