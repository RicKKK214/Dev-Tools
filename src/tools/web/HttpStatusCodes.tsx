import { useState, useMemo } from 'react';

interface StatusCode {
  code: number;
  name: string;
  description: string;
  category: string;
}

const STATUS_CODES: StatusCode[] = [
  // 1xx Informational
  { code: 100, name: 'Continue', description: 'The server has received the request headers and the client should proceed to send the request body.', category: 'Informational' },
  { code: 101, name: 'Switching Protocols', description: 'The server is switching to a different protocol as requested by the client.', category: 'Informational' },
  { code: 103, name: 'Early Hints', description: 'Used to return some response headers before the final HTTP message.', category: 'Informational' },

  // 2xx Success
  { code: 200, name: 'OK', description: 'The request has succeeded. The meaning depends on the HTTP method used.', category: 'Success' },
  { code: 201, name: 'Created', description: 'The request has been fulfilled and a new resource has been created.', category: 'Success' },
  { code: 202, name: 'Accepted', description: 'The request has been accepted for processing, but the processing has not been completed.', category: 'Success' },
  { code: 204, name: 'No Content', description: 'The server has fulfilled the request but does not need to return a body.', category: 'Success' },
  { code: 206, name: 'Partial Content', description: 'The server is delivering only part of the resource due to a Range header sent by the client.', category: 'Success' },

  // 3xx Redirection
  { code: 301, name: 'Moved Permanently', description: 'The resource has been permanently moved to a new URL. Future requests should use the new URL.', category: 'Redirection' },
  { code: 302, name: 'Found', description: 'The resource temporarily resides at a different URL. The client should continue using the original URL.', category: 'Redirection' },
  { code: 303, name: 'See Other', description: 'The response to the request can be found at a different URI using a GET method.', category: 'Redirection' },
  { code: 304, name: 'Not Modified', description: 'The resource has not been modified since the version specified by the request headers.', category: 'Redirection' },
  { code: 307, name: 'Temporary Redirect', description: 'The resource temporarily resides at a different URL. The method and body must not be changed.', category: 'Redirection' },
  { code: 308, name: 'Permanent Redirect', description: 'The resource has been permanently moved. The method and body must not be changed.', category: 'Redirection' },

  // 4xx Client Error
  { code: 400, name: 'Bad Request', description: 'The server cannot process the request due to malformed syntax or invalid parameters.', category: 'Client Error' },
  { code: 401, name: 'Unauthorized', description: 'Authentication is required and has not been provided or has failed.', category: 'Client Error' },
  { code: 403, name: 'Forbidden', description: 'The server understood the request but refuses to authorize it.', category: 'Client Error' },
  { code: 404, name: 'Not Found', description: 'The server cannot find the requested resource. The URL is not recognized.', category: 'Client Error' },
  { code: 405, name: 'Method Not Allowed', description: 'The HTTP method is not supported for the requested resource.', category: 'Client Error' },
  { code: 406, name: 'Not Acceptable', description: 'The server cannot produce a response matching the Accept headers.', category: 'Client Error' },
  { code: 408, name: 'Request Timeout', description: 'The server timed out waiting for the request.', category: 'Client Error' },
  { code: 409, name: 'Conflict', description: 'The request conflicts with the current state of the resource.', category: 'Client Error' },
  { code: 410, name: 'Gone', description: 'The resource has been permanently deleted and will not be available again.', category: 'Client Error' },
  { code: 413, name: 'Payload Too Large', description: 'The request payload is larger than the server is willing or able to process.', category: 'Client Error' },
  { code: 414, name: 'URI Too Long', description: 'The URI provided was too long for the server to process.', category: 'Client Error' },
  { code: 415, name: 'Unsupported Media Type', description: 'The request content type is not supported by the server.', category: 'Client Error' },
  { code: 422, name: 'Unprocessable Entity', description: 'The request was well-formed but contains semantic errors.', category: 'Client Error' },
  { code: 429, name: 'Too Many Requests', description: 'The client has sent too many requests in a given amount of time (rate limiting).', category: 'Client Error' },

  // 5xx Server Error
  { code: 500, name: 'Internal Server Error', description: 'The server encountered an unexpected condition that prevented it from fulfilling the request.', category: 'Server Error' },
  { code: 501, name: 'Not Implemented', description: 'The server does not support the functionality required to fulfill the request.', category: 'Server Error' },
  { code: 502, name: 'Bad Gateway', description: 'The server received an invalid response from an upstream server.', category: 'Server Error' },
  { code: 503, name: 'Service Unavailable', description: 'The server is currently unable to handle the request due to temporary overloading or maintenance.', category: 'Server Error' },
  { code: 504, name: 'Gateway Timeout', description: 'The server did not receive a timely response from an upstream server.', category: 'Server Error' },
];

export default function HttpStatusCodes() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return STATUS_CODES;
    const q = search.toLowerCase();
    return STATUS_CODES.filter(c =>
      String(c.code).includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div>
      <input
        className="tool-input"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by code, name, or description..."
        aria-label="Search HTTP status codes"
        style={{ marginBottom: '1rem' }}
      />

      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        {filtered.length} status code{filtered.length !== 1 ? 's' : ''} found
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Category</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(code => (
              <tr key={code.code}>
                <td><code>{code.code}</code></td>
                <td><strong>{code.name}</strong></td>
                <td><span className="badge">{code.category}</span></td>
                <td>{code.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
          No status codes match your search.
        </p>
      )}
    </div>
  );
}
