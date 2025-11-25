import { Component } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query-experimental';

@Component({
	selector: 'app-root',
	template: `
		<!-- comment out the line below and the test passes  -->
		{{ numbersQuery.isSuccess() }}
	`,
})
export class App {
	numbersQuery = injectQuery(() => ({
		queryKey: ['stuff'],
		queryFn: () => Promise.resolve([1, 2, 3, 4, 5]),
	}));
}
