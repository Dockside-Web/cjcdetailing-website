import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { contactInfo } from '../../data/info';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [
        RouterModule
    ],
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.css']
})
export class FooterComponent {
    currentYear = new Date().getFullYear();

    contactInfo = contactInfo;
}