import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.config.grade_levels:list';

export type ConfigurationGradeLevelCollection = ResponseData<operations, 'list_academics_configuration_grade_levels'>;
export type ConfigurationGradeLevelExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_configuration_grade_levels'>;

/** List Academics: Configuration - Grade Levels */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_grade_levels'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationGradeLevelCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_grade_levels'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationGradeLevelExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_grade_levels'>): Promise<ConfigurationGradeLevelCollection|ConfigurationGradeLevelExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/config/grade_levels', {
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
        `Error list of ConfigurationGradeLevel at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_configuration_grade_levels'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ConfigurationGradeLevelCollection|ConfigurationGradeLevelExpandedCollection;
}