import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PetComponent } from '../pet/pet.component';
import { Registry as RegistryModel } from './model/registry.model';
import { RegistryService } from './registry.service';

@Component({
  selector: 'app-registry',
  imports: [CommonModule, PetComponent],
  templateUrl: './registry.component.html',
  styleUrl: './registry.component.css',
})
export class RegistryComponent implements OnInit {
  public petsRegistry: Array<RegistryModel> = [];

  constructor(private registrySrv: RegistryService, private cdr: ChangeDetectorRef) { }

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

  trigger(){
    this.cdr.detectChanges();
  }

}
