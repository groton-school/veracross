import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admission.config.years.checklists:list';

export type ConfigurationChecklistCollection = ResponseData<operations, 'list_admission_configuration_checklists'>;
export type ConfigurationChecklistExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_configuration_checklists'>;

/** List Admission: Configuration - Checklists */
export async function list({ 
  school_year, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_configuration_checklists'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationChecklistCollection>;
export async function list({ 
  school_year, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_configuration_checklists'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationChecklistExpandedCollection>;
export async function list({ 
  school_year, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_configuration_checklists'>): Promise<ConfigurationChecklistCollection|ConfigurationChecklistExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admission/config/years/{school_year}/checklists', {
      params: {
        path : { school_year,  },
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
        `Error list of ConfigurationChecklist at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_configuration_checklists'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ConfigurationChecklistCollection|ConfigurationChecklistExpandedCollection;
}