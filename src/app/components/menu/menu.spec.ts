import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuComponent } from './menu';

describe('MenuComponent', () => {
  let fixture: ComponentFixture<MenuComponent>;
  let element: HTMLElement;
  let button: HTMLButtonElement;
  let panel: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();

    button = element.querySelector('button')!;
    panel = element.querySelector('#mega-menu')!;
  });

  const openMenu = async () => {
    button.click();
    await fixture.whenStable();
  };

  it('starts closed', () => {
    expect(panel.classList.contains('hidden')).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('opens and closes with the burger button', async () => {
    await openMenu();
    expect(panel.classList.contains('hidden')).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');

    button.click();
    await fixture.whenStable();
    expect(panel.classList.contains('hidden')).toBe(true);
  });

  it('closes when a link is clicked', async () => {
    await openMenu();
    const link = panel.querySelector('a')!;
    link.addEventListener('click', (event) => event.preventDefault());
    link.click();
    await fixture.whenStable();
    expect(panel.classList.contains('hidden')).toBe(true);
  });

  it('closes on Escape', async () => {
    await openMenu();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(panel.classList.contains('hidden')).toBe(true);
  });
});
