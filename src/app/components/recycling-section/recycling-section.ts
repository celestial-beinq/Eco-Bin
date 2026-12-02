import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recycling-section',
  imports: [RouterLink],
  templateUrl: './recycling-section.html',
  styleUrl: './recycling-section.css',
})
export class RecyclingSection {
  // Same material streams the operations dashboard reports on
  protected readonly materials = [
    { name: 'Cardboard & Paper', tip: 'Boxes, newspapers and office paper. Keep them dry and flat.' },
    { name: 'PET & Rigid Plastics', tip: 'Bottles, jars and containers. Empty and rinse them first.' },
    { name: 'Organic & Food Scraps', tip: 'Food leftovers and peelings. Keep them apart from other materials.' },
    { name: 'Scrap Metals & Glass', tip: 'Cans, metal offcuts and bottles. Wrap anything sharp.' },
  ];

  protected readonly steps = [
    { title: 'Sort', desc: 'Separate recyclables from general waste at home or at work.' },
    { title: 'Request', desc: 'Choose Recycling Services and the date that suits you.' },
    { title: 'Collect', desc: 'An operator is assigned to pick up your sorted materials.' },
    { title: 'Recover', desc: 'Materials go to recycling channels so they can be used again.' },
  ];
}
