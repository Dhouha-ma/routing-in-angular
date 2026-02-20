import { Component, DestroyRef, input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

import { UsersService } from '../users.service';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
})
export class UserTasksComponent implements OnInit {
  userId = input.required<string>();
  userName = '';

  constructor(
    private userService: UsersService,
    private activateRoute: ActivatedRoute,
    private destroyRef: DestroyRef,
  ) {}

  ngOnInit(): void {
    console.log(this.activateRoute);
    const subscription = this.activateRoute.paramMap.subscribe({
      next: (paramMap) =>
        (this.userName =
          this.userService.users.find(
            (user) => user.id === paramMap.get('userId'),
          )?.name || ''),
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
