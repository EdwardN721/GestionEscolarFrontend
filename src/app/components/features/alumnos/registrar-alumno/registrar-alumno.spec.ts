import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarAlumno } from './registrar-alumno';

describe('RegistrarAlumno', () => {
  let component: RegistrarAlumno;
  let fixture: ComponentFixture<RegistrarAlumno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarAlumno]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarAlumno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
