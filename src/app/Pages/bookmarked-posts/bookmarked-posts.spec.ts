import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookmarkedPosts } from './bookmarked-posts';

describe('BookmarkedPosts', () => {
	let component: BookmarkedPosts;
	let fixture: ComponentFixture<BookmarkedPosts>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [BookmarkedPosts],
		}).compileComponents();

		fixture = TestBed.createComponent(BookmarkedPosts);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
