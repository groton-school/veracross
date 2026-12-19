import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.config.grading_periods:list';

export type GradingPeriodCollection = ResponseData<operations, 'list_academics_grading_periods'>;
export type GradingPeriodExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_grading_periods'>;

/** List Academics: Grading Periods */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_grading_periods'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<GradingPeriodCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_grading_periods'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<GradingPeriodExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_grading_periods'>): Promise<GradingPeriodCollection|GradingPeriodExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/config/grading_periods', {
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
        `Error list of GradingPeriod at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_grading_periods'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as GradingPeriodCollection|GradingPeriodExpandedCollection;
}