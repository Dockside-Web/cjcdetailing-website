import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ContactComponent } from './pages/contact/contact'
import { ServicesComponent } from './pages/services/services';
import { AboutComponent } from './pages/about/about';
import { PrivacyPolicyPage } from './pages/legal/privacy-policy/privacy-policy';
import { TermsOfServicePage } from './pages/legal/terms-of-service/terms-of-service';

// `title` sets the browser tab / search result title; `data.description` is used by SeoService for the meta description
export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        title: 'CJC Detailing | Auto Detailing in Forest Hill & Harford County, MD',
        data: { description: 'CJC Detailing offers premium auto detailing, paint correction, XPEL window tint and paint protection in Forest Hill, serving all of Harford County, MD.' }
    },
    {
        path: 'services',
        component: ServicesComponent,
        title: 'Detailing Services & Pricing | CJC Detailing, Harford County, MD',
        data: { description: 'Maintenance details, full interior and exterior packages, XPEL window tint, paint protection film, headlight restoration and more. See pricing from CJC Detailing in Harford County, MD.' }
    },
    {
        path: 'about',
        component: AboutComponent,
        title: 'About Us | CJC Detailing, Forest Hill, MD',
        data: { description: 'Meet Cameron Commodari and CJC Detailing, a locally owned auto detailing shop in Forest Hill serving drivers across Harford County, MD.' }
    },
    {
        path: 'contact',
        component: ContactComponent,
        title: 'Contact Us | CJC Detailing, Forest Hill, MD',
        data: { description: 'Call, email or message CJC Detailing at 125 Industry Ln, Forest Hill, MD 21050. Open Monday to Friday, 8am to 5pm, serving all of Harford County.' }
    },
    {
        path: 'legal/privacy-policy',
        component: PrivacyPolicyPage,
        title: 'Privacy Policy | CJC Detailing',
        data: { description: 'How CJC Detailing LLC collects, uses and protects information submitted through this website.' }
    },
    {
        path: 'legal/terms-of-service',
        component: TermsOfServicePage,
        title: 'Terms of Service | CJC Detailing',
        data: { description: 'The terms that govern use of the CJC Detailing LLC website.' }
    },
    { path: '**', redirectTo: '' }
];
