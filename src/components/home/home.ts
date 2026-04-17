import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FarmList } from '../farm/farm-list/farm-list';
import { PoMenuItem, PoMenuModule, PoModule, PoPageModule, PoTableModule, PoToolbarAction, PoToolbarModule } from '@po-ui/ng-components';
import { AuthService } from '../../core/services/auth/auth';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [PoModule, RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  menuItemSelected: string;
  username: string;
  menus: Array<PoMenuItem> = [
    { label: 'Dashboard', link: '/home', icon: 'an an-house', shortLabel: 'home' },
    { label: 'Fazenda', link: '/home/farm', icon: 'an an-farm', shortLabel: 'fazenda' },
    { label: 'Talhão', link: '/home/field', icon: 'an an-tree', shortLabel: 'talhao' },
    { label: 'Safra', link: '/home/crop', icon: 'an an-plant', shortLabel: 'safra' },
    { label: 'Estoque', link: '/home/inventory', icon: 'an an-warehouse', shortLabel: 'estoque' }
  ];
  actions: Array<PoToolbarAction> = [
    { label: 'Logout', action: item => this.logout() }
  ];

  constructor(
    private authService: AuthService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.username = this.authService.getUserName();
    this.cd.detectChanges();
  }

  logout() {
    this.authService.logout();
    window.location.reload();
  }
}
