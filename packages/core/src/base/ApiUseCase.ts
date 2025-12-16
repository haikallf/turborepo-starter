import { ApiConfiguration, ApiVersion, HttpMethod } from '../api-config';
import { UseCase } from './UseCase';
import { toSnakeCaseDictionary } from '../utils/serialization';

export abstract class ApiUseCase<IRequest, IResponse> extends UseCase<IRequest, IResponse> {
  protected config: ApiConfiguration;

  constructor(config?: ApiConfiguration) {
    super();
    this.config = config || new ApiConfiguration({
      version: ApiVersion.V2,
      baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '',
    });
  }

  protected async request<T>(endpoint: string, method: HttpMethod = HttpMethod.GET, params?: unknown): Promise<T> {
    let url = `${this.config.baseUrl}/${this.config.version}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...this.config.defaultHeaders,
    };

    let requestBody: string | undefined;

    if (params) {
      const snakeParams = toSnakeCaseDictionary(params);

      if (method === HttpMethod.GET || method === HttpMethod.DELETE) {
        const searchParams = new URLSearchParams();
        Object.entries(snakeParams).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            searchParams.append(key, String(value));
          }
        });
        const query = searchParams.toString();
        if (query) {
          url += (url.includes('?') ? '&' : '?') + query;
        }
      } else {
        requestBody = JSON.stringify(snakeParams);
      }
    }

    const response = await fetch(url, {
      method,
      headers,
      body: requestBody,
    });

    if (!response.ok) {
        throw new Error(`API Request failed: ${response.statusText} (${response.status}) - ${url}`);
    }

    return response.json();
  }
}
