// src/main.server.ts
import 'zone.js/node';
import { renderApplication }       from '@angular/platform-server';
import { readFileSync }           from 'fs';
import { fileURLToPath }          from 'url';
import { dirname, join }          from 'path';

import { bootstrapApplication }                   from '@angular/platform-browser';
import { provideRouter }                          from '@angular/router';
import {
  provideHttpClient,
  withInterceptorsFromDi,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { importProvidersFrom }                    from '@angular/core';
import { ReactiveFormsModule }                    from '@angular/forms';

import { App }                    from './app/app';
import { routes }                 from './app/app.routes';
import { AuthInterceptor }        from './app/interceptors/auth-interceptor';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const browserDistPath = join(process.cwd(), 'dist', 'frontend');
const indexHtml       = readFileSync(join(browserDistPath, 'index.html'), 'utf8');

export function app(): Promise<string> {
  return renderApplication(
    () => bootstrapApplication(App, {
      providers: [
        provideRouter(routes),
        provideHttpClient(withInterceptorsFromDi()),
        importProvidersFrom(ReactiveFormsModule),
        {
          provide: HTTP_INTERCEPTORS,
          useClass: AuthInterceptor,
          multi: true
        }
      ]
    }),
    {
      document: indexHtml,
      url: '/'
    }
  );
}

export default app;
