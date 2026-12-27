import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import { OpenIMEvent } from '../constants/OpenIMEvents';
import Emitter from '../emitter';
import { NativeOpenIMEmitter } from '../OpenIMSDK.native';

jest.mock('../OpenIMSDK.native', () => {
  const { jest: mockJest } = require('@jest/globals');
  return { NativeOpenIMEmitter: { addListener: mockJest.fn() } };
});

type Listener = (...args: unknown[]) => void;

const addListener = jest.mocked(NativeOpenIMEmitter.addListener);

// One entry per native registration, in the order `on` made them.
let registrations: {
  eventName: string;
  listener: Listener;
  remove: jest.Mock<() => void>;
}[] = [];

// Every `remove` mock handed out, kept after removal so no call goes uncounted.
let removeMocks: jest.Mock<() => void>[] = [];

const emitNative = (eventName: string, ...args: unknown[]) => {
  registrations
    .filter((registration) => registration.eventName === eventName)
    .forEach((registration) => registration.listener(...args));
};

const createCallback = () => jest.fn<Listener>();

const countRemoveCalls = () =>
  removeMocks.reduce((total, remove) => total + remove.mock.calls.length, 0);

beforeEach(() => {
  registrations = [];
  removeMocks = [];
  addListener.mockReset();
  addListener.mockImplementation((eventName, listener) => {
    const remove = jest.fn(() => {
      registrations = registrations.filter((item) => item.remove !== remove);
    });
    registrations.push({ eventName, listener, remove });
    removeMocks.push(remove);
    return { remove } as unknown as ReturnType<
      typeof NativeOpenIMEmitter.addListener
    >;
  });
});

describe('Emitter.on', () => {
  it('registers one native listener under the event name', () => {
    const emitter = new Emitter();

    emitter.on(OpenIMEvent.OnRecvNewMessage, createCallback());

    expect(addListener).toHaveBeenCalledTimes(1);
    expect(addListener).toHaveBeenCalledWith(
      'onRecvNewMessage',
      expect.any(Function)
    );
  });

  it('calls the callback once with both native arguments in order', () => {
    const emitter = new Emitter();
    const callback = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);

    emitNative('onRecvNewMessage', 'first', 'second');

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith('first', 'second');
  });

  it('calls each of two callbacks on the same event once', () => {
    const emitter = new Emitter();
    const first = createCallback();
    const second = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, first);
    emitter.on(OpenIMEvent.OnRecvNewMessage, second);

    emitNative('onRecvNewMessage');

    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('calls a callback registered twice two times for one event', () => {
    const emitter = new Emitter();
    const callback = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);

    emitNative('onRecvNewMessage');

    expect(callback).toHaveBeenCalledTimes(2);
  });

  it('does not call the callback for another event', () => {
    const emitter = new Emitter();
    const callback = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);

    emitNative('onConnectSuccess');

    expect(callback).not.toHaveBeenCalled();
  });
});

describe('Emitter.off', () => {
  it('removes the native subscription and stops calling the callback', () => {
    const emitter = new Emitter();
    const callback = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);
    const [registration] = registrations;

    emitter.off(OpenIMEvent.OnRecvNewMessage, callback);
    emitNative('onRecvNewMessage');

    expect(registration?.remove).toHaveBeenCalledTimes(1);
    expect(callback).not.toHaveBeenCalled();
  });

  it('keeps the other callback when one of two is removed', () => {
    const emitter = new Emitter();
    const removed = createCallback();
    const kept = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, removed);
    emitter.on(OpenIMEvent.OnRecvNewMessage, kept);

    emitter.off(OpenIMEvent.OnRecvNewMessage, removed);
    emitNative('onRecvNewMessage');

    expect(removed).not.toHaveBeenCalled();
    expect(kept).toHaveBeenCalledTimes(1);
  });

  it('removes only the earlier of two registrations of one callback', () => {
    const emitter = new Emitter();
    const callback = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);
    const [earlier, later] = registrations;

    emitter.off(OpenIMEvent.OnRecvNewMessage, callback);
    emitNative('onRecvNewMessage');

    expect(earlier?.remove).toHaveBeenCalledTimes(1);
    expect(later?.remove).not.toHaveBeenCalled();
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('keeps the callback on the other event it is registered on', () => {
    const emitter = new Emitter();
    const callback = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);
    emitter.on(OpenIMEvent.OnConnectSuccess, callback);

    emitter.off(OpenIMEvent.OnRecvNewMessage, callback);
    emitNative('onRecvNewMessage');
    emitNative('onConnectSuccess', 'still here');

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith('still here');
  });

  it('does nothing for an event that was never registered', () => {
    const emitter = new Emitter();
    emitter.on(OpenIMEvent.OnRecvNewMessage, createCallback());

    expect(() =>
      emitter.off(OpenIMEvent.OnConnectSuccess, createCallback())
    ).not.toThrow();

    expect(countRemoveCalls()).toBe(0);
  });

  it('does nothing for a callback that was never registered', () => {
    const emitter = new Emitter();
    const registered = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, registered);

    expect(() =>
      emitter.off(OpenIMEvent.OnRecvNewMessage, createCallback())
    ).not.toThrow();
    emitNative('onRecvNewMessage');

    expect(countRemoveCalls()).toBe(0);
    expect(registered).toHaveBeenCalledTimes(1);
  });

  it('does not remove again when the same callback is removed twice', () => {
    const emitter = new Emitter();
    const callback = createCallback();
    emitter.on(OpenIMEvent.OnRecvNewMessage, callback);
    const [registration] = registrations;

    emitter.off(OpenIMEvent.OnRecvNewMessage, callback);

    expect(() =>
      emitter.off(OpenIMEvent.OnRecvNewMessage, callback)
    ).not.toThrow();
    expect(registration?.remove).toHaveBeenCalledTimes(1);
  });
});
