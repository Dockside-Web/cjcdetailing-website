import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LucideIconsModule } from '../../lucide.module';


interface OtherService {
  title: string;
  price?: string;
  details: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [
    RouterModule,
    LucideIconsModule
  ],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent {
  services = [
    {
      id: 'A',
      category: 'Maintenance',
      title: 'A Service | Great Maintenance Package',
      description: 'Our maintenance detail is designed to keep your vehicle looking its best between full detailing services. This package includes all the essentials to maintain your vehicle\'s appearance.',
      image: 'https://images.unsplash.com/photo-1681113376967-1fcd00cf78ee?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      price: 'Starting at $140',
      buttonText: 'Book Now',
      features: [
        'Hand wash & dry',
        'Tire & wheel cleaning',
        'Interior vacuum',
        'Dashboard & console wipe down',
        'Window cleaning',
        'Spray wax application'
      ],
      reverse: true
    },
    {
      id: 'B',
      category: 'Complete Package',
      title: 'B Service | Full Exterior & Minor Interior',
      description: 'Our signature full detail service provides comprehensive cleaning and protection for both the interior and exterior of your vehicle, restoring its showroom appearance.',
      image: 'https://images.unsplash.com/photo-1694678505374-817757bcae89?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      price: 'Starting at $345',
      buttonText: 'Book Now',
      features: [
        'Paint decontamination',
        'Exhaust tips cleaning',
        'Paint sealant application',
        'Deep interior cleaning',
        'Leather conditioning',
        'Wheel & wheel wells'
      ],
      reverse: false
    },
    {
      id: 'C',
      category: 'Complete Package',
      title: 'C Service | Full Exterior & Full Interior',
      description: 'This comprehensive, nose-to-tail package provides total vehicle rejuvenation, combining intensive exterior paint restoration and protection with a complete interior deep-clean and conditioning.',
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      price: 'Starting at $485',
      buttonText: 'Book Now',
      features: [
        'Complete wash and dry of vehicle',
        'Full interior steam',
        'Iron removal',
        'Clay bar treatment',
        'Deep clean & condition all leather',
        'Paint correction & protection',
      ],
      reverse: true
    },
    {
      id: 'window-tinting',
      category: 'Premium Protection',
      title: 'XPEL Window Tinting',
      description: 'Choose from our selection of high-performance XPEL window tinting films, including the ultimate XR Plus, the popular mid-tier XR, and the economical CS. All professionally installed on any or all windows.',
      image: 'https://images.unsplash.com/photo-1610647929723-a8922852cd44?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      price: 'Starting at $200',
      buttonText: 'Book Now',
      features: [
        'Heat rejection',
        'UV rejection',
        'Glare Reduction',
        'Window strip add-on'
      ],
      reverse: false
    }
  ];

  otherServices: OtherService[] = [
    {
      title: 'Full Exterior Only',
      price: 'Starting at $250',
      details: [
        'Thorough wash and dry of vehicle',
        'Bug, tar, and sap removal',
        'Iron removal',
        'Wheels, wheel wells, and tires',
        'Jamb cleaning',
        'Exhaust tips cleaned',
        'Engine detailing',
        'And More...'
      ]
    },
    {
      title: 'Full Interior Only',
      price: 'Starting at $250.00',
      details: [
        'Complete interior vacuum',
        'Shampoo and steam clean',
        'Headliner cleaned',
        'Deep clean + condition all leather',
        'Clean all surfaces',
        'Windows and mirrors',
        'Interior dressing',
        'Fabric guard'
      ]
    },
    {
      title: 'Decal Removal',
      price: '$100.00/hour (Determined by vehicle size and decal coverage)',
      details: [
        'Designed for commercial/fleet/work vehicles',
        'Safe removal of decals and graphics without damaging paint',
      ]
    },
    {
      title: 'Premium Exterior Wash',
      price: 'Starting at $40.00',
      details: [
        'Premium hand wash',
        'Wheel + tire cleaning',
        'Tire shine',
        'Window cleaning (Exterior only)'
      ]
    },
    {
      title: 'Paint Protection Films',
      price: 'Call for pricing',
      details: [
        'Protect your vehicle’s finish from rock chips and scratches',
        'Preserve original finish using XPEL-grade materials'
      ]
    },
    {
      title: 'Vinyl Wraps',
      price: 'Call for pricing',
      details: [
        'Customize your vehicle’s exterior affordably',
        'Durable and long-lasting',
        'Preserves original finish while refreshing the look'
      ]
    },
    {
      title: 'Headlight Restoration',
      price: '$100.00 ($50.00 per lens)',
      details: [
        'Restores foggy or oxidized headlights',
        'Improves clarity and nighttime visibility'
      ]
    },
    {
      title: 'Ozone Treatment',
      price: '$75.00',
      details: [
        'Interior odor neutralization treatment',
        'Eliminates persistent odors throughout the cabin and ventilation system'
      ]
    }
  ];

  faqs = [
    {
      question: 'How long does a full detail take?',
      answer: 'A full interior and exterior detail typically takes 6-8 hours, depending on the size and condition of the vehicle.'
    },
    {
      question: 'Do I need to prepare my vehicle before bringing it in?',
      answer: 'We ask that you remove personal belongings from your vehicle before your appointment. This helps us thoroughly clean all areas and ensures your valuables remain with you.'
    },
    {
      question: 'What\'s the difference between wax and ceramic coating?',
      answer: 'Wax provides temporary protection (2-3 months) and a glossy finish. Ceramic coatings offer longer-lasting protection (2-5 years), superior hardness, and enhanced hydrophobic properties that make maintenance easier.'
    }
  ];

  onBookService(serviceId: string): void {
    // Navigate to contact page or handle booking logic
    console.log('Booking service:', serviceId);
    // Example: this.router.navigate(['/contact']);

    if (serviceId == "A" || serviceId == "B" || serviceId == "C") {
      window.open('https://app.urable.com/virtual-shop/ZfzQ7ZQYrM7cAKNm1VWt/3P2cGG0UIKx7PuUyHF3E', '_blank', 'noopener,noreferrer');
    }
    else if (serviceId == "window-tinting") {
      window.open('https://app.urable.com/virtual-shop/ZfzQ7ZQYrM7cAKNm1VWt/eYBWumnLJdJ31Udnrw6r', '_blank', 'noopener,noreferrer');
    }
  }
}