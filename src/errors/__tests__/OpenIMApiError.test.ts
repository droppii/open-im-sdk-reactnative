import { describe, expect, it } from '@jest/globals';

import { OpenIMApiError } from '../OpenIMApiError';

describe('OpenIMApiError', () => {
  it('keeps the code, message and operationID it is built with', () => {
    const error = new OpenIMApiError(1001, 'boom', 'op-1');

    expect(error.code).toBe(1001);
    expect(error.message).toBe('boom');
    expect(error.operationID).toBe('op-1');
    expect(error.name).toBe('OpenIMApiError');
  });

  it('is recognised by instanceof as both OpenIMApiError and Error', () => {
    const error = new OpenIMApiError(1001, 'boom', 'op-1');

    expect(error).toBeInstanceOf(OpenIMApiError);
    expect(error).toBeInstanceOf(Error);
  });

  it('serialises to a JSON string with name, operationID, code and message in that order', () => {
    const error = new OpenIMApiError(1001, 'boom', 'op-1');

    const serialised = JSON.stringify(error);

    expect(serialised).toBe(
      '{"name":"OpenIMApiError","operationID":"op-1","code":1001,"message":"boom"}'
    );
  });

  it('keeps an empty operationID when the error has no operation', () => {
    const error = new OpenIMApiError(-1, 'x', '');

    expect(JSON.stringify(error)).toBe(
      '{"name":"OpenIMApiError","operationID":"","code":-1,"message":"x"}'
    );
  });
});
