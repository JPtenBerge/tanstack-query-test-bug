import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query-experimental';

describe('App', () => {
	let sut: App;
	let fixture: ComponentFixture<App>;

	beforeEach(async () => {
		TestBed.configureTestingModule({
			providers: [provideTanStackQuery(new QueryClient())],
			imports: [App],
		});
		fixture = TestBed.createComponent(App);
		sut = fixture.componentInstance;
	});

	it('fires a query', async () => {
		await triggerQueries(fixture);

		// expect(sut.numbersQuery.isSuccess()).toBe(true);
		expect(sut.numbersQuery.data()).toEqual([1, 2, 3, 4, 5]);
	});
});

const triggerQueries = async (fixture: ComponentFixture<unknown>) => {
	// Kick off effects & queries
	fixture.detectChanges();

	// Wait for TanStack Query + Angular to settle
	await fixture.whenStable();

	// Apply final results to the template / signals
	fixture.detectChanges();
};
