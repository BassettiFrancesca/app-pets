import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Registry as RegistryModel } from '../registry/model/registry.model';

@Component({
  selector: 'pet',
  imports: [],
  templateUrl: './pet.component.html',
  styleUrl: './pet.component.css',
})
export class PetComponent {
  @Input() public petsRegistry: Array<RegistryModel> = new Array<RegistryModel>();
}
