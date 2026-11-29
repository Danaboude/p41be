// Date and number formats for the site languages. Imported by app.config.ts, so both the
// browser and the prerender (server) have them; the date pipe fails on unregistered locales.
import { registerLocaleData } from '@angular/common';
import nl from '@angular/common/locales/nl';
import fr from '@angular/common/locales/fr';
import de from '@angular/common/locales/de';

registerLocaleData(nl, 'nl');
registerLocaleData(fr, 'fr');
registerLocaleData(de, 'de');
