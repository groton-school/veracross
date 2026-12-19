import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admission.config.years:list';

export type ConfigurationYearCollection = ResponseData<operations, 'list_admission_configuration_years'>;
export type ConfigurationYearExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_configuration_years'>;

/** List Admission: Configuration - Years */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_configuration_years'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationYearCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_configuration_years'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationYearExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_configuration_years'>): Promise<ConfigurationYearCollection|ConfigurationYearExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admission/config/years', {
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
        `Error list of ConfigurationYear at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_configuration_years'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ConfigurationYearCollection|ConfigurationYearExpandedCollection;
}