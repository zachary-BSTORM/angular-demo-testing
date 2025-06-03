
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { provideRouter } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

// Début du bloc de test pour le composant AppComponent
describe('AppComponent', () => {

  // Avant chaque test, on configure un environnement de test Angular
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // AppComponent est un composant "standalone", donc on l'importe directement
      imports: [AppComponent],
      // On fournit ici les dépendances nécessaires au composant
      providers: [
        // Simule une configuration de routage vide pour satisfaire le RouterLink et RouterOutlet
        provideRouter([]),

        // On simule ici un ActivatedRoute avec des observables vides,
        // car il peut être injecté dans AppComponent ou un composant enfant
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({}),          // paramètres d'URL (ex: /page/:id)
            queryParams: of({}),     // paramètres de type ?param=value
            fragment: of(''),        // partie #fragment de l'URL
            data: of({}),            // données statiques du routeur
            outlet: 'primary',       // nom de l'outlet
            component: AppComponent, // composant ciblé
            snapshot: {},            // état instantané de la route
            url: of([])              // segments de l'URL
          }
        }
      ]
    }).compileComponents(); // Compilation des composants pour les tests
  });

  // Test 1 : Vérifie que le composant est bien créé
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent); // création du composant
    const app = fixture.componentInstance; // récupération de l'instance
    expect(app).toBeTruthy(); // le composant devrait exister (≠ null/undefined)
  });

  // Test 2 : Vérifie que le titre du composant est bien celui attendu
  it(`should have the 'Angular - test : Karma & jasmine' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Angular - test : Karma & jasmine'); // comparaison exacte du titre
  });

  // Test 3 : Vérifie que le titre est bien affiché dans le HTML (dans un <h1>)
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges(); // déclenche la détection des changements (ngOnInit, bindings, etc.)
    const compiled = fixture.nativeElement as HTMLElement; // récupération du DOM généré
    // On s'assure que le texte du <h1> contient bien le titre
    expect(compiled.querySelector('h1')?.textContent)
      .toContain('Angular - test : Karma & jasmine');
  });

});
