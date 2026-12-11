import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  inject,
  signal
} from '@angular/core';


import { prefersReducedMotion } from '../../core/gsap';
import { SectionStateService } from '../../core/section-state.service';
import { SectionRailComponent } from '../../layout/section-rail/section-rail';
import { ContactComponent } from '../contact/contact';
import { CybersecurityComponent } from '../cybersecurity/cybersecurity';
import { EducationComponent } from '../education/education';
import { GponComponent } from '../gpon/gpon';
import { HeroComponent } from '../hero/hero';
import { ExperienceComponent } from '../experience/experience';
import { ProjectsComponent } from '../projects/projects';
import { SkillsComponent } from '../skills/skills';

@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    SectionRailComponent,
    SkillsComponent,
    EducationComponent,
    ExperienceComponent,
    ProjectsComponent,
    CybersecurityComponent,
    GponComponent,
    ContactComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private readonly sectionState = inject(SectionStateService);

  protected readonly terminalLines: string[] = [
    'Get-ADUser -Filter * -SearchBase "OU=Users"',
    'netsh interface ip show config',
    'm365-admin audit-log --status active'
  ];

  protected readonly typedCommand = signal('');
  protected readonly lineIndex = signal(0);
  protected readonly activeLine = computed(() => this.terminalLines[this.lineIndex()] ?? '');

  private timeoutId?: number;
  private deleting = false;

  ngAfterViewInit(): void {
    this.sectionState.observe();

    if (prefersReducedMotion()) {
      this.typedCommand.set(this.terminalLines[0]);
      return;
    }
    this.schedule(220);
  }

  ngOnDestroy(): void {
    this.sectionState.disconnect();
    if (this.timeoutId) {
      window.clearTimeout(this.timeoutId);
    }
  }

  private schedule(delayMs: number): void {
    this.timeoutId = window.setTimeout(() => this.tickTyping(), delayMs);
  }

  private tickTyping(): void {
    const target = this.activeLine();
    const current = this.typedCommand();

    if (!this.deleting && current.length < target.length) {
      this.typedCommand.set(target.slice(0, current.length + 1));
      this.schedule(55 + Math.random() * 70);
      return;
    }

    if (!this.deleting && current.length === target.length) {
      this.deleting = true;
      this.schedule(1200);
      return;
    }

    if (this.deleting && current.length > 0) {
      this.typedCommand.set(target.slice(0, current.length - 1));
      this.schedule(35);
      return;
    }

    this.deleting = false;
    this.lineIndex.update((value) => (value + 1) % this.terminalLines.length);
    this.schedule(200);
  }
}


