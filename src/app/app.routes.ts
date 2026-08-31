import { Routes, provideRouter, withRouterConfig } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ContactComponent } from './pages/contact/contact'
import { ServicesComponent } from './pages/services/services';
import { AboutComponent } from './pages/about/about';
import { PrivacyPolicyPage } from './pages/legal/privacy-policy/privacy-policy';
import { TermsOfServicePage } from './pages/legal/terms-of-service/terms-of-service';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'services', component: ServicesComponent },
    { path: 'about', component: AboutComponent },
    { path: 'legal/privacy-policy', component: PrivacyPolicyPage },
    { path: 'legal/terms-of-service', component: TermsOfServicePage },
    { path: '**', redirectTo: '' }
];
