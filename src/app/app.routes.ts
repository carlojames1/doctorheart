import { Routes } from '@angular/router';


import { Landing } from './pages/landing/landing';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { OverviewComponent } from './pages/overview/overview';
import { Disorders } from './pages/disorders/disorders';


import { Olfactory } from './pages/nerves/olfactory/olfactory';
import { Optic } from './pages/nerves/optic/optic';
import { Oculomotor } from './pages/nerves/oculomotor/oculomotor';
import { Trochlear } from './pages/nerves/trochlear/trochlear';
import { Trigeminal } from './pages/nerves/trigeminal/trigeminal';
import { Abducens } from './pages/nerves/abducens/abducens';
import { Facial } from './pages/nerves/facial/facial';
import { Vestibulocochlear } from './pages/nerves/vestibulocochlear/vestibulocochlear';
import { Glossopharyngeal } from './pages/nerves/glossopharyngeal/glossopharyngeal';
import { Vagus } from './pages/nerves/vagus/vagus';
import { Accessory } from './pages/nerves/accessory/accessory';
import { Hypoglossal } from './pages/nerves/hypoglossal/hypoglossal';

export const routes: Routes = [

  
  { path: '', component: Landing },

  
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  
  { path: 'overview', component: OverviewComponent },
  { path: 'disorders', component: Disorders },

  
  { path: 'olfactory', component: Olfactory},
  { path: 'optic', component: Optic },
  { path: 'oculomotor', component: Oculomotor },
  { path: 'trochlear', component: Trochlear },
  { path: 'trigeminal', component: Trigeminal },
  { path: 'abducens', component: Abducens },
  { path: 'facial', component: Facial },
  { path: 'vestibulocochlear', component: Vestibulocochlear },
  { path: 'glossopharyngeal', component: Glossopharyngeal},
  { path: 'vagus', component: Vagus},
  { path: 'accessory', component: Accessory },
  { path: 'hypoglossal', component: Hypoglossal },

  
  { path: '**', redirectTo: '' }

];