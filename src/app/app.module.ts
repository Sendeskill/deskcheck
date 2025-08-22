import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { NZ_I18N, pt_BR } from 'ng-zorro-antd/i18n';
import { NZ_ICONS } from 'ng-zorro-antd/icon';
import { IconDefinition } from '@ant-design/icons-angular';
import { HomeOutline, DashboardOutline, MenuFoldOutline, MenuUnfoldOutline, UserOutline, BellOutline, ToolOutline, CheckSquareOutline, FileTextOutline, PoweroffOutline } from '@ant-design/icons-angular/icons';
import { registerLocaleData } from '@angular/common';
import pt from '@angular/common/locales/pt';
registerLocaleData(pt);

import { AppRoutingModule } from './app-routing.module';
import { LayoutModule } from './layout/layout-module';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { App } from './app';

const icons: IconDefinition[] = [
  HomeOutline,
  DashboardOutline,
  MenuFoldOutline,
  MenuUnfoldOutline,
  UserOutline,
  BellOutline,
  ToolOutline,
  CheckSquareOutline,
  FileTextOutline,
  PoweroffOutline
];

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    LayoutModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: NZ_I18N, useValue: pt_BR },
    { provide: NZ_ICONS, useValue: icons }
  ],
  bootstrap: [App]
})
export class AppModule { }
