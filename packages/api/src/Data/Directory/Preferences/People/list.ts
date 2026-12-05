import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { 
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js';

export const LIST_SCOPE = 'directory.preferences.people:list';

export type PersonCollection = 
  | ResponseData<operations, 'list_directory_preferences_person'>
  | ResponseDataValuesExpanded<operations, 'list_directory_preferences_person'>;

/** List Directory Preferences: Person */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_directory_preferences_person'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'list_directory_preferences_person'>>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_directory_preferences_person'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'list_directory_preferences_person'>>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_directory_preferences_person'>): Promise<PersonCollection> {
  const collection: PersonCollection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/directory/preferences/people', {
      params: {
                header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of Person at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_directory_preferences_person'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection;
}