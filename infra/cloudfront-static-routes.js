function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri === '/') return request;
  var last = uri.substring(uri.lastIndexOf('/') + 1);
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  } else if (last.indexOf('.') === -1) {
    request.uri = uri + '/index.html';
  }
  return request;
}
