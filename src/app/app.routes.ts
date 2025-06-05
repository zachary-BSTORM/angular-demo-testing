import { Routes } from '@angular/router';
import { TestBaseComponent } from '../Components/Testing-explains-Pages/test-base/test-base.component';
import { ItComponent } from '../Components/Testing-explains-Pages/it/it.component';
import { ComponentTestComponent } from '../Components/Testing-explains-Pages/component-test/component-test.component';
import { MockInjectComponent } from '../Components/Testing-explains-Pages/mock-inject/mock-inject.component';
import { ProductListComponent } from '../Components/Products/product-list/product-list.component';
import { ProductAddComponent } from '../Components/Products/product-add/product-add.component';
import { ProductUpdateComponent } from '../Components/Products/product-update/product-update.component';
import { ProductDetailsComponent } from '../Components/Products/product-details/product-details.component';


export const routes: Routes = [
    { path : ''          , component : TestBaseComponent     },
    { path : 'it'        , component : ItComponent           },
    { path : 'component' , component : ComponentTestComponent},
    { path : 'mock'      , component : MockInjectComponent   },


    // products routes
    { path : 'products'  , component : ProductListComponent  },
    { path : 'product-add'  , component : ProductAddComponent  },
    { path : 'product-update/:id'  , component : ProductUpdateComponent  },
    { path : 'product-details/:id'  , component : ProductDetailsComponent  },
];
