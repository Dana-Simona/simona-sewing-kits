'use client';
import _ from 'lodash';
import React from 'react';

const path1: string =
	'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H266.067C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971C326.822 118.51 337 131.478 337 146.373V162.775C337 192.17 313.17 216 283.775 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108Z';

const path2: string =
	'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H266.067C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971C326.822 118.51 337 131.478 337 146.373V162.775C337 192.17 313.17 216 283.775 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108Z';

const RoundedStar: React.FC = () => {
	const splitStringIntoObject = (str: string) => {
		const result: { type: string; value: string[] }[] = [];
		let currentKey = '';
		let currentValue = '';

		for (let i = 0; i < str.length; i++) {
			const char = str[i];

			if (/[A-Za-z]/.test(char)) {
				if (currentKey) {
					result.push({ type: currentKey, value: currentValue.trim().split(' ') });
				}
				currentKey = char;
				currentValue = '';
			} else {
				currentValue += char;
			}
		}

		if (currentKey) {
			result.push({ type: currentKey, value: currentValue.trim().split(' ') });
		}

		return result;
	};

	// const middlePath useAnimate/State/whatever matches the description

	const morphPaths = (path1: string, path2: string) => {
		const convertedPath1 = splitStringIntoObject(path1);
		const convertedPath2 = splitStringIntoObject(path2);

		if (convertedPath1[0].type === 'D' && convertedPath2[0].type === 'D') {
			// await updateMiddlePath
		}
	};

	morphPaths(path1, path2);

	return (
		<div className='w-96 h-96'>
			<svg width='337' height='216' viewBox='0 0 337 216' fill='none' xmlns='http://www.w3.org/2000/svg'>
				<path
					id='explore more base'
					d='M0 108
						C0 72.5648 0 54.8472 6.26657 41.0509
						C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657
						C54.8472 0 72.5648 0 108 0
						H266.067
						C296.366 0 314.423 33.7846 297.588 58.9761
						L293.156 65.6078
						C280.688 84.2654 290.556 109.64 312.354 114.971
						C326.822 118.51 337 131.478 337 146.373
						V162.775
						C337 192.17 313.17 216 283.775 216
						H108
						C72.5648 216 54.8472 216 41.0509 209.733
						C25.6297 202.729 13.2712 190.37 6.26657 174.949
						C0 161.153 0 143.435 0 108
						Z'
					fill='#C4C4C4'
				/>
			</svg>
			<svg width='347' height='216' viewBox='0 0 347 216' fill='none' xmlns='http://www.w3.org/2000/svg'>
				<path
					d='M0.9022 50.4373
						C5.81381 21.3185 31.0294 0 60.5595 0
						H173.91
						H237.91
						C273.815 0 291.768 0 305.716 6.42998
						C320.852 13.4079 333.002 25.5576 339.98 40.6938
						C346.41 54.6415 346.41 72.5943 346.41 108.5
						V160.922
						C346.41 191.341 321.75 216 291.331 216
						H283.411
						C257.224 216 236.042 194.686 236.205 168.5
						C236.368 142.314 215.185 121 188.999 121
						H60.5595
						C23.1263 121 -5.3239 87.3491 0.9022 50.4373
						Z'
					fill='#D9D9D9'
				/>
			</svg>
		</div>
	);
};

export default RoundedStar;
