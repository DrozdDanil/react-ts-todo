declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*svg' {
	const content: any;
	export default content;
}

type Todo = {
	id: number;
	name: string;
	description: string;
	checked: boolean;
	// guid and updatedAt/createdAt date
};