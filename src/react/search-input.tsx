import React from 'react';

//////////////
//////////////

export interface SearchInputProps {
	searchActive: boolean;
	onChange: (input: string) => void;
	showSearchInput: () => void;
	hideSearchInput: () => void;
	placeholder?: string;
	value?: string;
}

/**
 * Optional React search field. Lives on the `/react` entry so the DOM kit stays React-free.
 */
export const SearchInput: React.FC<SearchInputProps> = (props) => {
	if (!props.searchActive) {
		return (
			<button type="button" className="au_search-reveal" onClick={props.showSearchInput}>
				Search
			</button>
		);
	}
	return (
		<input
			className="au_search-input"
			type="search"
			value={props.value ?? ''}
			placeholder={props.placeholder ?? 'Search'}
			onChange={(event) => props.onChange(event.target.value)}
			onBlur={props.hideSearchInput}
			autoFocus
		/>
	);
};
