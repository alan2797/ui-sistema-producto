import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { TokenService } from '../services/token.service';

@Directive({
  selector: '[appHasRole]',
  standalone: true,
})
export class HasRoleDirective {
  private roles: string[] = [];

  constructor(
    private templateRef: TemplateRef<any>,
    private vcr: ViewContainerRef,
    private tokenService: TokenService
  ) {}

  @Input() set appHasRole(roles: string[]) {
    this.roles = roles;
    this.updateView();
  }

  private updateView() {
    this.vcr.clear();
    if (this.tokenService.canAccess(this.roles)) {
      this.vcr.createEmbeddedView(this.templateRef);
    }
  }
}
