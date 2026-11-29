import { fetchTasks } from '@api/task';

global.fetch = jest.fn();

describe('fetchTasks', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('должен успешно загружать задачи', async () => {
    const mockResponse = {
      todos: [
        { id: 1, todo: 'Тестовая задача', completed: false, userId: 1 }
      ]
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await fetchTasks();

    expect(result).toHaveLength(1);
    expect(result[0].todo).toBe('Тестовая задача');
  });

  it('должен выбрасывать ошибку, если сервер вернул статус не 200', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(fetchTasks()).rejects.toThrow('HTTP error! status: 500');
  });
});