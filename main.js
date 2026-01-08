const app = document.getElementById('app');
const path = window.location.pathname;

const homeLinks = /* HTML */ `
	<h2>Home</h2>
	<ul>
		<li><a href="/customers/12345">Customer 12345</a></li>
		<li><a href="/account-details/1273381">Account 1273381</a></li>
		<li>
			<a href="/customers/123/account-details/2563">
				Customer 123 + Account 2563
			</a>
		</li>
		<li><a href="/generic-page">Generic page without specific IDs</a></li>
		<li>
			<a href="/different-path/123/with-same-id/2563">
				Same IDs with different path segments
			</a>
		</li>
	</ul>
`;

const backHomeLink = `<p class="back-link"><a href="/">← Back to Home</a></p>`;

function render() {
	// Generic page (no IDs)
	if (path === '/generic-page') {
		app.innerHTML = `
      <h2>Generic Page</h2>
      <p>This is a generic page without any specific IDs.</p>
      ${backHomeLink}
    `;
		return;
	}

	// Random page with different path segments
	if (path.startsWith('/different-path/')) {
		const parts = path.split('/');
		app.innerHTML = `
    <h2>Random Page</h2>
    <p>First ID: ${parts[2]}</p>
    <p>Second ID: ${parts[4]}</p>
    ${backHomeLink}
  `;
		return;
	}

	// Customer page
	if (path.startsWith('/customers/')) {
		const id = path.split('/')[2];
		app.innerHTML = `
      <h2>Customer Page</h2>
      <p>Customer ID: ${id}</p>
      ${backHomeLink}
    `;
		return;
	}

	// Account page
	if (path.startsWith('/account-details/')) {
		const id = path.split('/')[2];
		app.innerHTML = `
      <h2>Account Details</h2>
      <p>Account ID: ${id}</p>
      ${backHomeLink}
    `;
		return;
	}

	// Combined page
	if (path.includes('/customers/') && path.includes('/account-details/')) {
		const parts = path.split('/');
		app.innerHTML = `
      <h2>Customer + Account</h2>
      <p>Customer ID: ${parts[2]}</p>
      <p>Account ID: ${parts[4]}</p>
      ${backHomeLink}
    `;
		return;
	}

	// Home
	app.innerHTML = homeLinks;
}

render();
