import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemperatureController } from './temperature-controller';

describe('TemperatureController', () => {
  let component: TemperatureController;
  let fixture: ComponentFixture<TemperatureController>;
  let compiled: HTMLElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemperatureController],
    }).compileComponents();

    fixture = TestBed.createComponent(TemperatureController);
    component = fixture.componentInstance;
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });
  const getButton = (label: string): HTMLButtonElement | undefined => {
    return Array.from(compiled.querySelectorAll('button')).find(
      btn => btn.textContent?.trim() === label
    );
  };

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('2.check initial temperature', () => {
    expect(component.temperature()).toBe(24);
  });

  it('3.increase temperature', () => {
    component.increase();
    expect(component.temperature()).toBe(25);
  });
  
  it('4.decrease temperature', () => {
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('5.increase twice && reset temperature', () => {
    component.increase();
    component.increase();
    expect(component.temperature()).toBe(26);
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('6. increase temperature when temperature is 30', () => {
    component.temperature.set(30);
    component.increase();
    expect(component.temperature()).toBe(30);
  });

  it('7.decrease temperature when temperature is 16', () => {
    component.temperature.set(16);
    component.decrease();
    expect(component.temperature()).toBe(16);
  });

  it('8. click the Increase button', () => {
    getButton('Increase')?.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('25°C');
  });

  it('9. click the Decrease button', () => {
    getButton('Decrease')?.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('23°C');
  });
 
 it('10. click the Reset button after increasing', () => {
    getButton('Increase')?.click();
    getButton('Reset')?.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('24°C');
  });
});

