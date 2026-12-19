export default function Login() {
return (
<div className="p-10 max-w-md mx-auto">
<h2 className="text-2xl font-bold mb-4">Admin Login</h2>
<input className="border p-2 w-full mb-3" placeholder="Email" />
<input className="border p-2 w-full mb-3" type="password" placeholder="Password" />
<button className="bg-primary text-white w-full py-2">Login</button>
</div>
);
}