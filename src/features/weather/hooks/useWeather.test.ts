import { act, renderHook, waitFor } from '@testing-library/react-native';
import { jsonResponse, mockFetch } from '@/testing/fetchMock';
import graz from '../model/__fixtures__/openMeteoGraz.json';
import { useWeather } from './useWeather';

const coords = { latitude: 47.07, longitude: 15.44 };
let fetchMock: jest.SpiedFunction<typeof fetch>;

describe('useWeather', () => {
  beforeEach(() => {
    fetchMock = mockFetch();
  });

  it('loads the weather for the coordinates', async () => {
    fetchMock.mockResolvedValue(jsonResponse(graz));

    const { result } = await renderHook(() => useWeather(coords));

    await waitFor(() => expect(result.current.state.status).toBe('ready'));
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('latitude=47.07'),
      expect.anything(),
    );
  });

  it('reports the kind of error', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 503));

    const { result } = await renderHook(() => useWeather(coords));

    await waitFor(() =>
      expect(result.current.state).toEqual({ status: 'error', errorKind: 'http' }),
    );
  });

  it('loads again on refresh', async () => {
    fetchMock.mockResolvedValue(jsonResponse(graz));
    const { result } = await renderHook(() => useWeather(coords));
    await waitFor(() => expect(result.current.state.status).toBe('ready'));

    await act(() => result.current.refresh());

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(result.current.state).toMatchObject({ status: 'ready', isRefreshing: false });
  });
});
