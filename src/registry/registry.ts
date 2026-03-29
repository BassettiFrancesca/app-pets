import { Component, inject } from '@angular/core';
import { RegistryService } from './registry.service';
import { Registry as RegistryModel } from './model/registry.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registry',
  imports: [CommonModule],
  templateUrl: './registry.html',
  styleUrl: './registry.css',
})
export class Registry {
  public petsRegistry: Array<RegistryModel> = [];

  constructor(private registrySrv: RegistryService) { }

  ngOnInit() {
    this.registrySrv.fetchPets().subscribe(
      (data) => {
        this.petsRegistry = data;
        console.log(this.petsRegistry);
      },
      (error) => { console.error('Errore:', error); },
      () => { console.log('Completato'); }
    );

  }
}
