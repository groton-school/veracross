import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'directory.staff_faculty:list';

export type StaffFacultyCollection = ResponseData<operations, 'list_directory_staff_faculty'>;
export type StaffFacultyExpandedCollection = ResponseDataValuesExpanded<operations, 'list_directory_staff_faculty'>;

/** List Directory: Staff/Faculty */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_directory_staff_faculty'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<StaffFacultyCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_directory_staff_faculty'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<StaffFacultyExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_directory_staff_faculty'>): Promise<StaffFacultyCollection|StaffFacultyExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/directory/staff_faculty', {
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
        `Error list of StaffFaculty at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_directory_staff_faculty'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as StaffFacultyCollection|StaffFacultyExpandedCollection;
}