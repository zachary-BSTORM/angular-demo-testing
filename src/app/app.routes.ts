import { Routes } from '@angular/router';
import { TestBaseComponent } from '../Components/test-base/test-base.component';
import { ItComponent } from '../Components/it/it.component';
import { ComponentTestComponent } from '../Components/component-test/component-test.component';
import { MockInjectComponent } from '../Components/mock-inject/mock-inject.component';


export const routes: Routes = [
    {  path : '' , component : TestBaseComponent},
    { path : 'it' , component : ItComponent},
    {path : 'component' , component : ComponentTestComponent},
    {path :'mock' , component : MockInjectComponent}
];
