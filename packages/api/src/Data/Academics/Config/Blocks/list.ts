import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { 
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js';

export const LIST_SCOPE = 'academics.config.blocks:list';

export type ConfigurationBlocksPeriodCollection = 
  | ResponseData<operations, 'list_academics_configuration_blocks_periods'>
  | ResponseDataValuesExpanded<operations, 'list_academics_configuration_blocks_periods'>;

/** List Academics: Configuration - Blocks/Periods */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_blocks_periods'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'list_academics_configuration_blocks_periods'>>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_blocks_periods'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'list_academics_configuration_blocks_periods'>>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_blocks_periods'>): Promise<ConfigurationBlocksPeriodCollection> {
  const collection: ConfigurationBlocksPeriodCollection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/config/blocks', {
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
        `Error list of ConfigurationBlocksPeriod at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_configuration_blocks_periods'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection;
}