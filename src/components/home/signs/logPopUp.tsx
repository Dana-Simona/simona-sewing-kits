'use client';
import { useState } from 'react';

const SignInPopup = ({
	onClose,
	onSubmit,
}: {
	onClose: () => void;
	onSubmit: (data: { name: string; email: string }) => void;
}) => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
	});
	const [errors, setErrors] = useState({
		name: '',
		email: '',
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		// Clear error when user types
		if (errors[name as keyof typeof errors]) {
			setErrors((prev) => ({ ...prev, [name]: '' }));
		}
	};

	const validate = () => {
		let valid = true;
		const newErrors = { name: '', email: '' };

		if (!formData.name.trim()) {
			newErrors.name = 'Name is required';
			valid = false;
		}

		if (!formData.email.trim()) {
			newErrors.email = 'Email is required';
			valid = false;
		} else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
			newErrors.email = 'Email is invalid';
			valid = false;
		}

		setErrors(newErrors);
		return valid;
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (validate()) {
			onSubmit(formData);
		}
	};

	return (
		<div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50'>
			<div className='bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden'>
				<div className='p-6'>
					<div className='flex justify-between items-center mb-4'>
						<h2 className='text-2xl font-bold text-gray-800'>Sign In</h2>
						<button onClick={onClose} className='text-gray-500 hover:text-gray-700'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								className='h-6 w-6'
								fill='none'
								viewBox='0 0 24 24'
								stroke='currentColor'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M6 18L18 6M6 6l12 12'
								/>
							</svg>
						</button>
					</div>

					<form onSubmit={handleSubmit}>
						<div className='mb-4'>
							<label htmlFor='name' className='block text-sm font-medium text-gray-700 mb-1'>
								Name
							</label>
							<input
								type='text'
								id='name'
								name='name'
								value={formData.name}
								onChange={handleChange}
								className={`w-full px-3 py-2 border rounded-md ${
									errors.name ? 'border-red-500' : 'border-gray-300'
								} focus:outline-hidden focus:ring-2 focus:ring-blue-500`}
								placeholder='Your name'
							/>
							{errors.name && <p className='mt-1 text-sm text-red-600'>{errors.name}</p>}
						</div>

						<div className='mb-6'>
							<label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>
								Email
							</label>
							<input
								type='email'
								id='email'
								name='email'
								value={formData.email}
								onChange={handleChange}
								className={`w-full px-3 py-2 border rounded-md ${
									errors.email ? 'border-red-500' : 'border-gray-300'
								} focus:outline-hidden focus:ring-2 focus:ring-blue-500`}
								placeholder='your.email@example.com'
							/>
							{errors.email && <p className='mt-1 text-sm text-red-600'>{errors.email}</p>}
						</div>

						<div className='flex items-center justify-between'>
							<button
								type='submit'
								className='w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors'
							>
								Sign In
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default SignInPopup;
