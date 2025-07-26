import React, { useEffect, useRef } from 'react';

type Point = { x: number; y: number };

interface BezierCurveProps {
	startPoint: Point; // P0
	controlPoint: Point; // P1
	endPoint: Point; // P2
}

/**
 * React component to draw a quadratic Bézier curve using three points.
 */
const BezierCurve: React.FC<BezierCurveProps> = ({ startPoint, controlPoint, endPoint }) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		// Clear the canvas before drawing
		ctx.clearRect(0, 0, canvas.width, canvas.height);

		// Function to calculate a point on a quadratic Bézier curve
		const quadraticBezier = (P0: Point, P1: Point, P2: Point, t: number): Point => {
			const x = (1 - t) ** 2 * P0.x + 2 * (1 - t) * t * P1.x + t ** 2 * P2.x;
			const y = (1 - t) ** 2 * P0.y + 2 * (1 - t) * t * P1.y + t ** 2 * P2.y;
			return { x, y };
		};

		// Generate points along the Bézier curve
		const numPoints = 100; // Number of points to draw the curve
		const points: Point[] = [];
		for (let i = 0; i <= numPoints; i++) {
			const t = i / numPoints;
			const point = quadraticBezier(startPoint, controlPoint, endPoint, t);
			points.push(point);
		}

		// Draw the Bézier curve
		ctx.beginPath();
		ctx.moveTo(startPoint.x, startPoint.y);
		for (const point of points) {
			ctx.lineTo(point.x, point.y);
		}
		ctx.strokeStyle = 'blue';
		ctx.lineWidth = 2;
		ctx.stroke();

		// Draw the control points for visualization
		ctx.fillStyle = 'red';
		ctx.beginPath();
		ctx.arc(startPoint.x, startPoint.y, 5, 0, 2 * Math.PI); // Start point (P0)
		ctx.arc(endPoint.x, endPoint.y, 5, 0, 2 * Math.PI); // End point (P2)
		ctx.arc(controlPoint.x, controlPoint.y, 5, 0, 2 * Math.PI); // Control point (P1)
		// ctx.fill();
	}, [startPoint, controlPoint, endPoint]);

	return <canvas className='w-96' ref={canvasRef} width={300} height={200} style={{ border: '1px solid black' }} />;
};

export default BezierCurve;
