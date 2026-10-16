import { Injectable, inject, DOCUMENT } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

export const SITE_URL = 'https://cjcdetailing.com';

/**
 * Keeps the meta description, canonical URL and social sharing tags in sync with the current route.
 * Titles come from the `title` property on each route; descriptions come from `data.description`.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
    private meta = inject(Meta);
    private title = inject(Title);
    private document = inject(DOCUMENT);

    update(route: ActivatedRoute, url: string): void {
        let leaf = route;
        while (leaf.firstChild) {
            leaf = leaf.firstChild;
        }

        const description: string | undefined = leaf.snapshot.data['description'];
        const path = url.split(/[?#]/)[0];
        const canonicalUrl = SITE_URL + (path === '/' ? '/' : path.replace(/\/$/, ''));
        const pageTitle = leaf.snapshot.title ?? this.title.getTitle();

        if (description) {
            this.meta.updateTag({ name: 'description', content: description });
            this.meta.updateTag({ property: 'og:description', content: description });
        }
        this.meta.updateTag({ property: 'og:title', content: pageTitle });
        this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
        this.setCanonical(canonicalUrl);
    }

    private setCanonical(href: string): void {
        let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!link) {
            link = this.document.createElement('link');
            link.setAttribute('rel', 'canonical');
            this.document.head.appendChild(link);
        }
        link.setAttribute('href', href);
    }
}
